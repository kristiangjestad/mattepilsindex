import { stages, type Stage } from './datapath'

export { stages }

type AluOp = 'add' | 'sub' | 'and' | 'or'
export type Instruction =
  | { op: AluOp; rd: number; rs1: number; rs2: number }
  | { op: 'addi' | 'andi' | 'lw'; rd: number; rs1: number; imm: number }
  | { op: 'sw'; rs1: number; rs2: number; imm: number }
  | { op: 'beq'; rs1: number; rs2: number; target: number }

export type Program = {
  code: readonly Instruction[]
  registers?: Readonly<Record<number, number>>
  memory?: Readonly<Record<number, number>>
}

export type PipelineOptions = { forwarding: boolean; branchInId: boolean }

type Fetched = { kind: 'instruction'; id: number; pc: number; instruction: Instruction }
type Bubble = { kind: 'bubble'; id: number; reason: 'stall' | 'flush' }
type Slot<T = unknown> = (Fetched & T) | Bubble | null
type Operands = { a: number; b: number }
type Result = { result: number; storeData: number }
export type Forward = {
  from: 'EX/MEM' | 'MEM/WB'
  to: 'ID' | 'EX'
  register: number
  operand: 'rs1' | 'rs2'
  value: number
}
export type Cycle = {
  number: number
  slots: Record<Stage, Slot>
  stall: { reason: 'load-use' | 'raw'; register: number } | null
  branch: { stage: 'ID' | 'EX'; taken: boolean; target: number } | null
  flushed: readonly ('IF' | 'ID')[]
  forwards: Forward[]
}

function destination(slot: Slot): number | undefined {
  if (slot?.kind !== 'instruction') return
  const instruction = slot.instruction
  if ('rd' in instruction && instruction.rd !== 0) return instruction.rd
}

function alu(instruction: Instruction, { a, b }: Operands): number {
  switch (instruction.op) {
    case 'add': return (a + b) | 0
    case 'sub': return (a - b) | 0
    case 'and': return a & b
    case 'or': return a | b
    case 'addi': return (a + instruction.imm) | 0
    // RISC-V fortegnsutvider også immediate-feltet i andi fra 12 bit.
    case 'andi': return a & ((instruction.imm << 20) >> 20)
    case 'lw':
    case 'sw': return (a + instruction.imm) >>> 0
    case 'beq': return 0
  }
}

export function simulatePipeline(program: Program, options: PipelineOptions, maxCycles = 256) {
  const registers = Array.from({ length: 32 }, (_, r) => r === 0 ? 0 : (program.registers?.[r] ?? 0) | 0)
  const memory = new Map(Object.entries(program.memory ?? {}).map(([address, value]) => [Number(address) >>> 0, value | 0]))
  const cycles: Cycle[] = []
  let serial = 0
  let pc = 0
  let iff: Slot = null
  let id: Slot = null
  let ex: Slot<Operands> = null
  let mem: Slot<Result> = null
  let wb: Slot<Result> = null
  let retired = 0
  const hasWork = () => Boolean(program.code[pc] || [id, ex, mem, wb].some((slot) => slot?.kind === 'instruction'))
  const bubble = (reason: Bubble['reason']): Bubble => ({ kind: 'bubble', id: ++serial, reason })

  while (hasWork() && cycles.length < maxCycles) {
    const instruction = program.code[pc]
    if (!iff && instruction) iff = { kind: 'instruction', id: ++serial, pc, instruction }
    const cycle: Cycle = {
      number: cycles.length + 1,
      slots: { IF: iff, ID: id, EX: ex, MEM: mem, WB: wb },
      stall: null,
      branch: null,
      flushed: [],
      forwards: [],
    }

    // WB skriver før registerlesingen i ID. EX bruker de lagrede operandene fra ID/EX.
    if (wb?.kind === 'instruction') {
      const rd = destination(wb)
      if (rd !== undefined) registers[rd] = wb.result
      retired++
    }

    function operand(register: number | undefined, fallback: number, to: Forward['to'], input: Forward['operand']) {
      if (register === undefined || !options.forwarding) return fallback
      if (mem?.kind === 'instruction' && destination(mem) === register) {
        if (mem.instruction.op === 'lw') return fallback
        cycle.forwards.push({ from: 'EX/MEM', to, register, operand: input, value: mem.result })
        return mem.result
      }
      if (to === 'EX' && wb?.kind === 'instruction' && destination(wb) === register) {
        cycle.forwards.push({ from: 'MEM/WB', to, register, operand: input, value: wb.result })
        return wb.result
      }
      return fallback
    }

    let nextWb = mem
    if (mem?.kind === 'instruction') {
      if (mem.instruction.op === 'sw') memory.set(mem.result, mem.storeData)
      if (mem.instruction.op === 'lw') nextWb = { ...mem, result: memory.get(mem.result) ?? 0 }
    }

    let nextMem: Slot<Result> = ex?.kind === 'instruction' ? null : ex
    if (ex?.kind === 'instruction') {
      const ins = ex.instruction
      const values = ins.op === 'beq' && options.branchInId ? ex : {
        a: operand(ins.rs1, ex.a, 'EX', 'rs1'),
        b: operand('rs2' in ins ? ins.rs2 : undefined, ex.b, 'EX', 'rs2'),
      }
      nextMem = { ...ex, result: alu(ins, values), storeData: values.b }
      if (ins.op === 'beq' && !options.branchInId) {
        cycle.branch = { stage: 'EX', taken: values.a === values.b, target: ins.target }
      }
    }

    let nextEx: Slot<Operands> = id?.kind === 'instruction' ? null : id
    // Et eldre hopp i EX forkaster ID før en eventuell datafare der får fryse PC.
    if (!cycle.branch?.taken && id?.kind === 'instruction') {
      const ins = id.instruction
      const earlyBranch = ins.op === 'beq' && options.branchInId
      const rs2 = 'rs2' in ins ? ins.rs2 : undefined
      for (const register of [ins.rs1, rs2]) {
        if (register === undefined || register === 0) continue
        const producer = destination(ex) === register ? ex : destination(mem) === register ? mem : null
        if (producer?.kind !== 'instruction') continue
        const load = producer.instruction.op === 'lw'
        if (!options.forwarding || (producer === ex && (earlyBranch || load)) || (earlyBranch && load)) {
          cycle.stall = { reason: load ? 'load-use' : 'raw', register }
          break
        }
      }

      if (!cycle.stall) {
        let a = registers[ins.rs1]
        let b = rs2 === undefined ? 0 : registers[rs2]
        if (earlyBranch) {
          a = operand(ins.rs1, a, 'ID', 'rs1')
          b = operand(rs2, b, 'ID', 'rs2')
          cycle.branch = { stage: 'ID', taken: a === b, target: ins.target }
        }
        nextEx = { ...id, a, b }
      }
    }

    if (cycle.branch?.taken) {
      cycle.flushed = cycle.branch.stage === 'EX' ? ['IF', 'ID'] : ['IF']
      id = bubble('flush')
      if (cycle.branch.stage === 'EX') nextEx = bubble('flush')
      iff = null
      pc = cycle.branch.target
    } else if (cycle.stall) {
      nextEx = bubble('stall')
    } else {
      id = iff
      iff = null
      pc++
    }
    wb = nextWb
    mem = nextMem
    ex = nextEx
    cycles.push(cycle)
  }

  return { cycles, totalCycles: cycles.length, retired, registers, memory, finished: !hasWork() }
}

export const branchLabel = (pc: number) => pc === 0 ? 'start' : `L${pc + 1}`

export function assembly(ins: Instruction): string {
  const x = (r: number) => `x${r}`
  switch (ins.op) {
    case 'beq': return `beq ${x(ins.rs1)}, ${x(ins.rs2)}, ${branchLabel(ins.target)}`
    case 'lw': return `lw ${x(ins.rd)}, ${ins.imm}(${x(ins.rs1)})`
    case 'sw': return `sw ${x(ins.rs2)}, ${ins.imm}(${x(ins.rs1)})`
    case 'addi': return `addi ${x(ins.rd)}, ${x(ins.rs1)}, ${ins.imm}`
    case 'andi': return `andi ${x(ins.rd)}, ${x(ins.rs1)}, 0x${(ins.imm & 0xfff).toString(16)}`
    default: return `${ins.op} ${x(ins.rd)}, ${x(ins.rs1)}, ${x(ins.rs2)}`
  }
}

export const pipelineRules = [
  'WB skriver før ID leser i samme sykel.',
  'IF og MEM har egne porter. Alle minneoppslag tar én sykel.',
  'Hopp antas å falle gjennom. Tatt hopp tømmer IF og eventuelt ID.',
  'Lagring får også data via EX. Hopp i ID kan få ALU-resultat fra EX/MEM.',
  'Register og minneord starter på 0 der ingen verdi er oppgitt.',
]

function loop(reordered: boolean): Program {
  const sum: Instruction = { op: 'add', rd: 8, rs1: 8, rs2: 7 }
  const step: Instruction = { op: 'addi', rd: 5, rs1: 5, imm: 8 }
  return {
    code: [
      { op: 'lw', rd: 6, rs1: 5, imm: 0 },
      { op: 'lw', rd: 7, rs1: 5, imm: 4 },
      ...(reordered ? [step, sum] : [sum, step]),
      { op: 'beq', rs1: 6, rs2: 0, target: 0 },
      { op: 'andi', rd: 5, rs1: 5, imm: 0x800 },
    ],
    // Hvert par inneholder et stoppflagg og et tall som legges til summen.
    memory: { 4: 3, 12: 9, 20: 2, 24: 1, 28: 7 },
  }
}

export const pipelineExamples: readonly { label: string; about: string; program: Program }[] = [
  {
    label: 'Les og bruk',
    about: 'Last et ord, bruk det i ALU-en og lagre resultatet.',
    program: {
      code: [
        { op: 'lw', rd: 5, rs1: 0, imm: 0 },
        { op: 'add', rd: 6, rs1: 5, rs2: 5 },
        { op: 'sub', rd: 7, rs1: 6, rs2: 5 },
        { op: 'and', rd: 8, rs1: 6, rs2: 7 },
        { op: 'or', rd: 9, rs1: 8, rs2: 7 },
        { op: 'sw', rs1: 0, rs2: 9, imm: 4 },
      ],
      memory: { 0: 5 },
    },
  },
  {
    label: 'Løkke som i k26',
    about: 'Summer fire ord. Første ord i hvert par er 0 mens løkka fortsetter og 1 ved siste runde.',
    program: loop(false),
  },
  {
    label: 'Omstokket løkke',
    about: 'Flytt pekeren før summen beregnes. Da får lasten tid til å bli klar.',
    program: loop(true),
  },
  {
    label: 'Hopp med datafare',
    about: 'Hoppet sammenligner et register som instruksjonen rett før skriver.',
    program: {
      code: [
        { op: 'addi', rd: 1, rs1: 0, imm: 3 },
        { op: 'beq', rs1: 1, rs2: 2, target: 4 },
        { op: 'sw', rs1: 0, rs2: 1, imm: 0 },
        { op: 'addi', rd: 3, rs1: 0, imm: 7 },
        { op: 'add', rd: 4, rs1: 1, rs2: 2 },
      ],
      registers: { 2: 3 },
    },
  },
]
