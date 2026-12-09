// Flersykelprosessoren fra kont 2026 oppgave 4 og ordinær 2024 oppgave 3 som modell: ett felles minne, IR, MDR, A, B og
// ALUOut, og én ALU som både øker PC og regner. Datastien har ingen egen vei for hopp, så instruksjonene er R-type
// (add, sub, and, or, srl), lw og sw. Kontrollenheten er en tilstandsmaskin: hver instruksjonsklasse går gjennom en fast
// rekke steg, og hvert steg har sitt kontrollord. Simuleringen går én sykel om gangen med tre-verdi-logikk (null =
// ukjent), så diagrammet (components/Multicycle.tsx) kan vise hva et kontrollord gjør, også når det er feil.
import { encode as encodeSingle, hex, randomInstr, type Instr } from './datapath'
import { int, pick, type Rand } from './drill/rand'

export const mcOps = ['add', 'sub', 'and', 'or', 'srl', 'lw', 'sw'] as const
export type McOp = (typeof mcOps)[number]
export type McKlass = 'R' | 'lw' | 'sw'
export const mcKlassOf = (op: McOp): McKlass => (op === 'lw' || op === 'sw' ? op : 'R')

/** Samme form som enkeltsykelprosessoren, men med srl i tillegg. */
export type McInstr = Omit<Instr, 'op'> & { op: McOp }

export function mcEncode(i: McInstr): number {
  if (i.op === 'srl') return ((i.rs2 << 20) | (i.rs1 << 15) | (5 << 12) | (i.rd << 7) | 0b0110011) >>> 0
  return encodeSingle(i as Instr)
}

export function mcAsm(i: McInstr): string {
  const k = mcKlassOf(i.op)
  if (k === 'R') return `${i.op} x${i.rd}, x${i.rs1}, x${i.rs2}`
  if (k === 'lw') return `lw x${i.rd}, ${i.imm}(x${i.rs1})`
  return `sw x${i.rs2}, ${i.imm}(x${i.rs1})`
}

// ── Signalene ───────────────────────────────────────────────

export const mcSignals = ['PCWrite', 'IorD', 'MemRead', 'MemWrite', 'IRWrite', 'MemToReg', 'RegWrite', 'ALUSrcA', 'ALUSrcB', 'ALUOp'] as const
export type McSignal = (typeof mcSignals)[number]
/** Signalene eksamen spør om. ALUOp skal ikke fylles ut i kont 2026 og ordinær 2024. */
export const askedSignals = mcSignals.filter((s) => s !== 'ALUOp')
export const twoBit = (s: McSignal) => s === 'ALUSrcB' || s === 'ALUOp'
/** Verdiene et signal kan ha i svaret: 0, 1 og X, eller 00, 01, 10 og XX for de to 2-bits signalene. */
export const choicesFor = (s: McSignal) => (twoBit(s) ? ['00', '01', '10', 'XX'] : ['0', '1', 'X'])

export type McControl = Record<McSignal, string>
export type McPartial = Partial<McControl>

// ── Stegene i tilstandsmaskinen ─────────────────────────────

export type Step = 'hent' | 'dekod' | 'utfor' | 'adresse' | 'les' | 'lagre' | 'skrivR' | 'skrivLw'

export const stepName: Record<Step, string> = {
  hent: 'Hent',
  dekod: 'Dekod og les registre',
  utfor: 'Utfør (R-type)',
  adresse: 'Regn ut adressen (lw/sw)',
  les: 'Les minnet (lw)',
  lagre: 'Skriv minnet (sw)',
  skrivR: 'Skriv tilbake (R-type)',
  skrivLw: 'Skriv tilbake (lw)',
}

export const stepsOf: Record<McKlass, Step[]> = {
  R: ['hent', 'dekod', 'utfor', 'skrivR'],
  lw: ['hent', 'dekod', 'adresse', 'les', 'skrivLw'],
  sw: ['hent', 'dekod', 'adresse', 'lagre'],
}
export const allSteps = Object.keys(stepName) as Step[]

const row = (v: string): McControl => {
  const [PCWrite, IorD, MemRead, MemWrite, IRWrite, MemToReg, RegWrite, ALUSrcA, ALUSrcB, ALUOp] = v.split(' ')
  return { PCWrite, IorD, MemRead, MemWrite, IRWrite, MemToReg, RegWrite, ALUSrcA, ALUSrcB, ALUOp }
}

/** Kontrollord per steg for tidsplanen med PC + 4 i hentesykelen. Kont 2026 godtok også sykel 2 eller 4 for R-type. */
export const controlTable: Record<Step, McControl> = {
  //                 PCW IorD MR MW IRW MtR RW SrcA SrcB ALUOp
  hent: /*      */ row('1 0 1 0 1 X 0 0 01 00'),
  dekod: /*     */ row('0 X 0 0 0 X 0 X XX XX'),
  utfor: /*     */ row('0 X 0 0 0 X 0 1 00 10'),
  adresse: /*   */ row('0 X 0 0 0 X 0 1 10 00'),
  les: /*       */ row('0 1 1 0 0 X 0 X XX XX'),
  lagre: /*     */ row('0 1 0 1 0 X 0 X XX XX'),
  skrivR: /*    */ row('0 X 0 0 0 0 1 X XX XX'),
  skrivLw: /*   */ row('0 X 0 0 0 1 1 X XX XX'),
}

/** Kort begrunnelse for et signal i et steg, slik du ville skrevet den på eksamen. */
export function mcWhy(step: Step, s: McSignal, i: McInstr): string {
  const mem = step === 'hent' || step === 'les' || step === 'lagre'
  const alu = step === 'hent' || step === 'utfor' || step === 'adresse'
  switch (s) {
    case 'PCWrite':
      return step === 'hent' ? 'PC + 4 fra ALU-en lagres i PC.' : 'PC holder allerede adressen til neste instruksjon.'
    case 'IorD':
      return step === 'hent' ? 'Adressen er PC.' : mem ? 'Adressen er ALUOut, som ble regnet ut i forrige sykel.' : 'Minnet brukes ikke.'
    case 'MemRead':
      return step === 'hent' ? 'Instruksjonen leses fra minnet.' : step === 'les' ? 'Ordet leses fra minnet inn i MDR.' : 'Minnet skal ikke leses.'
    case 'MemWrite':
      return step === 'lagre' ? `B (verdien i x${i.rs2}) skrives til minnet.` : 'Minnet skal ikke endres.'
    case 'IRWrite':
      return step === 'hent' ? 'Instruksjonen lagres i IR.' : step === 'les' ? 'IR må beholde instruksjonen. Det som leses, skal bare til MDR.' : 'IR beholder instruksjonen.'
    case 'MemToReg':
      return step === 'skrivR' ? 'ALUOut skrives til registerfila.' : step === 'skrivLw' ? 'MDR skrives til registerfila.' : 'RegWrite er 0, så valget skrives ikke noe sted.'
    case 'RegWrite':
      return step === 'skrivR' || step === 'skrivLw' ? `Resultatet skrives til x${i.rd}.` : 'Ingen register skal endres.'
    case 'ALUSrcA':
      return step === 'hent' ? 'ALU-en regner PC + 4.' : alu ? `Første operand er A (x${i.rs1}).` : 'ALU-resultatet brukes ikke.'
    case 'ALUSrcB':
      return step === 'hent'
        ? 'Konstanten 4.'
        : step === 'utfor'
          ? `Andre operand er B (x${i.rs2}).`
          : step === 'adresse'
            ? 'Immediate fra ImmGen.'
            : 'ALU-resultatet brukes ikke.'
    case 'ALUOp':
      return step === 'hent'
        ? 'Addisjon for PC + 4.'
        : step === 'utfor'
          ? 'Funct-feltene velger operasjonen.'
          : step === 'adresse'
            ? 'Addisjon, rs1 + immediate.'
            : 'ALU-resultatet brukes ikke.'
  }
}

// ── Simulering ──────────────────────────────────────────────

type V = number | null

/** De interne registrene og registerfila. null = ukjent (for eksempel det forrige instruksjon la igjen). */
export type McState = { pc: V; ir: V; mdr: V; a: V; b: V; aluOut: V; regs: V[] }

export const internalRegs = ['pc', 'ir', 'mdr', 'a', 'b', 'aluOut'] as const
export type InternalReg = (typeof internalRegs)[number]
export const regLabel: Record<InternalReg, string> = { pc: 'PC', ir: 'IR', mdr: 'MDR', a: 'A', b: 'B', aluOut: 'ALUOut' }

export type McWire =
  | 'pc-iord' | 'aluout-iord' | 'iord-mem' | 'b-memwd' | 'mem-ir' | 'mem-mdr'
  | 'ir-ctrl' | 'ir-rs1' | 'ir-rs2' | 'ir-rd' | 'ir-imm' | 'ir-aluctl'
  | 'mdr-wbmux' | 'aluout-wbmux' | 'wbmux-reg' | 'rd1-a' | 'rd2-b'
  | 'pc-srca' | 'a-srca' | 'b-srcb' | 'four-srcb' | 'imm-srcb' | 'srca-alu' | 'srcb-alu'
  | 'aluctl-alu' | 'alu-pc' | 'alu-aluout'

export type AluFn = 'add' | 'sub' | 'and' | 'or' | 'srl'

export type McSim = {
  /** Tilstanden ved starten av sykelen (det registrene gir ut) og ved slutten. */
  before: McState
  after: McState
  memAddr: V
  memData: V
  aluA: V
  aluB: V
  imm: V
  fn: AluFn | null
  alu: V
  wb: V
  regWrite: { rd: number; value: V } | null | 'ukjent'
  memWrite: { addr: V; value: V } | null | 'ukjent'
  used: Set<McWire>
}

export const startState = (i: McInstr): McState => ({ pc: i.pc, ir: null, mdr: null, a: null, b: null, aluOut: null, regs: [...i.regs] })

/** Adressen lw og sw bruker. */
export const dataAddr = (i: McInstr) => i.regs[i.rs1] + i.imm

/** Det som ligger i minnet: instruksjonen på PC, og for lw ordet på dataadressen. Alt annet er ukjent. */
function memAt(i: McInstr, addr: V): V {
  if (addr === null) return null
  if (addr === i.pc) return mcEncode(i)
  if (i.op === 'lw' && addr === dataAddr(i)) return i.memWord
  return null
}

const bit = (v: string | undefined) => (v === '0' || v === '1' ? Number(v) : null)
const mux = (sel: string | undefined, ins: V[]): V => {
  if (sel === undefined) return null
  const n = sel.length === 2 && /^[01]{2}$/.test(sel) ? parseInt(sel, 2) : bit(sel)
  if (n !== null) return ins[n] ?? null
  // X: verdien er bare kjent hvis alle inngangene er like.
  return ins.every((v) => v !== null && v === ins[0]) ? ins[0] : null
}
const toI32 = (n: number) => n | 0

function decode(ir: V) {
  if (ir === null) return null
  const sx = (v: number, bits: number) => (v << (32 - bits)) >> (32 - bits)
  const opcode = ir & 0x7f
  const imm = opcode === 0b0100011 ? sx(((ir >>> 25) << 5) | ((ir >>> 7) & 31), 12) : opcode === 0b0000011 ? sx(ir >>> 20, 12) : null
  return { opcode, rs1: (ir >>> 15) & 31, rs2: (ir >>> 20) & 31, rd: (ir >>> 7) & 31, f3: (ir >>> 12) & 7, f30: (ir >>> 30) & 1, imm }
}

function aluFn(op: string | undefined, f: ReturnType<typeof decode>): AluFn | null {
  if (op === '00') return 'add'
  if (op === '01') return 'sub'
  if (op !== '10' || !f) return null
  if (f.f3 === 0) return f.f30 ? 'sub' : 'add'
  if (f.f3 === 7) return 'and'
  if (f.f3 === 6) return 'or'
  if (f.f3 === 5 && !f.f30) return 'srl'
  return null
}

const apply = (fn: AluFn, a: number, b: number) =>
  fn === 'add' ? toI32(a + b) : fn === 'sub' ? toI32(a - b) : fn === 'and' ? a & b : fn === 'or' ? a | b : a >>> (b & 31)

/** Én klokkesykel med kontrollordet `c`. Signaler som ikke er satt, regnes som ukjente. */
export function mcSimulate(i: McInstr, s: McState, c: McPartial, step?: Step): McSim {
  const f = decode(s.ir)
  const memAddr = mux(c.IorD, [s.pc, s.aluOut])
  const memData = c.MemRead === '1' ? memAt(i, memAddr) : null
  const imm = f?.imm ?? null
  const aluA = mux(c.ALUSrcA, [s.pc, s.a])
  const aluB = mux(c.ALUSrcB, [s.b, 4, imm, null])
  const fn = aluFn(c.ALUOp, f)
  const alu = fn && aluA !== null && aluB !== null ? apply(fn, aluA, aluB) : null
  const wb = mux(c.MemToReg, [s.aluOut, s.mdr])

  const keep = (sel: string | undefined, old: V, next: V): V => (sel === '1' ? next : sel === '0' ? old : old !== null && old === next ? old : null)
  const regs = [...s.regs]
  const regWrite = c.RegWrite === '0' ? null : c.RegWrite === '1' && f ? { rd: f.rd, value: wb } : 'ukjent'
  if (regWrite && regWrite !== 'ukjent' && regWrite.rd !== 0) regs[regWrite.rd] = regWrite.value
  const memWrite = c.MemWrite === '0' ? null : c.MemWrite === '1' ? { addr: memAddr, value: s.b } : 'ukjent'

  // Som i P&H §4.5 oppdateres MDR, A, B og ALUOut hver sykel. PC og IR har skrivesignal.
  const after: McState = {
    pc: keep(c.PCWrite, s.pc, alu),
    ir: keep(c.IRWrite, s.ir, memData),
    // MDR har ingen skriveaktivering: den tar inn det minnet gir ut hver sykel, og det er udefinert når minnet ikke leses.
    mdr: memData,
    a: f ? s.regs[f.rs1] : null,
    b: f ? s.regs[f.rs2] : null,
    aluOut: alu,
    regs,
  }

  const may1 = (v: string | undefined) => v === '1' || v === 'X'
  const may0 = (v: string | undefined) => v === '0' || v === 'X'
  const used = new Set<McWire>()
  const add = (...w: McWire[]) => w.forEach((x) => used.add(x))
  if (may1(c.MemRead) || may1(c.MemWrite)) {
    add('iord-mem')
    if (may0(c.IorD)) add('pc-iord')
    if (may1(c.IorD)) add('aluout-iord')
  }
  if (may1(c.MemRead)) {
    add('mem-mdr')
    if (may1(c.IRWrite)) add('mem-ir')
  }
  if (may1(c.MemWrite)) add('b-memwd')
  if (may1(c.RegWrite)) {
    add('wbmux-reg', 'ir-rd')
    if (may0(c.MemToReg)) add('aluout-wbmux')
    if (may1(c.MemToReg)) add('mdr-wbmux')
  }
  const srcA = c.ALUSrcA === '0' || c.ALUSrcA === '1'
  const srcB = c.ALUSrcB === '00' || c.ALUSrcB === '01' || c.ALUSrcB === '10'
  if (may1(c.PCWrite) || srcA || srcB) {
    add('srca-alu', 'srcb-alu', 'aluctl-alu', 'alu-aluout')
    if (c.ALUSrcA === '0') add('pc-srca')
    if (c.ALUSrcA === '1') add('a-srca')
    if (c.ALUSrcB === '00') add('b-srcb')
    if (c.ALUSrcB === '01') add('four-srcb')
    if (c.ALUSrcB === '10') add('ir-imm', 'imm-srcb')
    if (c.ALUOp === '10') add('ir-aluctl')
  }
  if (may1(c.PCWrite)) add('alu-pc')
  // A og B tar inn registerverdiene hver sykel, men det er i dekodingen de leses for å brukes.
  if (step === 'dekod') add('ir-ctrl', 'ir-rs1', 'ir-rs2', 'rd1-a', 'rd2-b')

  return { before: s, after, memAddr, memData, aluA, aluB, imm, fn, alu, wb, regWrite, memWrite, used }
}

/** Hele instruksjonen med riktige kontrollord: én simulering per steg. */
export function mcRun(i: McInstr): { step: Step; control: McControl; sim: McSim }[] {
  let s = startState(i)
  return stepsOf[mcKlassOf(i.op)].map((step) => {
    const control = controlTable[step]
    const sim = mcSimulate(i, s, control, step)
    s = sim.after
    return { step, control, sim }
  })
}

/** Verdien i et internt register som tekst. IR vises som instruksjonen. */
export function showReg(r: InternalReg, v: V, i: McInstr): string {
  if (v === null) return r === 'mdr' ? 'udefinert' : '?'
  if (r === 'ir') return v === mcEncode(i) ? mcAsm(i) : hex(v)
  if (r === 'mdr' && v === mcEncode(i)) return `${hex(v)} (instruksjonen)`
  return String(v)
}

const opSym: Record<AluFn, string> = { add: '+', sub: '−', and: 'AND', or: 'OR', srl: '>>>' }

/** Hva som skjer i steget, med verdiene. */
export function stepText(step: Step, i: McInstr, sim: McSim): string {
  const v = (n: V) => (n === null ? '?' : String(n))
  const { before: s, after: t } = sim
  switch (step) {
    case 'hent':
      return `IorD = 0 sender PC = ${v(s.pc)} til minnet, som gir ut ${hex(mcEncode(i))}. IRWrite = 1 lagrer instruksjonen i IR. Samtidig regner ALU-en PC + 4 = ${v(sim.alu)}, og PCWrite = 1 lagrer det i PC.`
    case 'dekod':
      return i.op === 'lw'
        ? `Kontrollenheten ser opcode 0000011 (lw) og velger neste tilstand. Registerfila leser basisadressen x${i.rs1} = ${v(t.a)} til A. B får også en verdi (bit 24–20 er en del av immediate), men den brukes ikke.`
        : `Kontrollenheten ser opcode ${i.op === 'sw' ? '0100011 (sw)' : '0110011 (R-type)'} og velger neste tilstand. Registerfila leser x${i.rs1} = ${v(t.a)} til A og x${i.rs2} = ${v(t.b)} til B.`
    case 'utfor':
      return `ALUSrcA = 1 og ALUSrcB = 00 gir ALU-en A og B. Den regner ${v(sim.aluA)} ${sim.fn ? opSym[sim.fn] : '?'} ${v(sim.aluB)} = ${v(sim.alu)}, som lagres i ALUOut.`
    case 'adresse':
      return `ALUSrcA = 1 og ALUSrcB = 10 gir ALU-en A og immediate. Den regner adressen ${v(sim.aluA)} + ${v(sim.aluB)} = ${v(sim.alu)}, som lagres i ALUOut.`
    case 'les':
      return `IorD = 1 sender ALUOut = ${v(s.aluOut)} til minnet. MemRead = 1 leser Mem[${v(sim.memAddr)}] = ${v(sim.memData)} inn i MDR. IRWrite = 0, så IR beholder instruksjonen.`
    case 'lagre':
      return `IorD = 1 sender ALUOut = ${v(s.aluOut)} til minnet, og MemWrite = 1 skriver B = ${v(s.b)} til Mem[${v(sim.memAddr)}]. Instruksjonen er ferdig.`
    case 'skrivR':
      return `MemToReg = 0 velger ALUOut = ${v(s.aluOut)}, og RegWrite = 1 skriver det til x${i.rd}. Instruksjonen er ferdig.`
    case 'skrivLw':
      return `MemToReg = 1 velger MDR = ${v(s.mdr)}, og RegWrite = 1 skriver det til x${i.rd}. Instruksjonen er ferdig.`
  }
}

// ── Retting ─────────────────────────────────────────────────

export type McMark = 'riktig' | 'feil' | 'tom' | 'burde-vaert-x'

/** Rett ett signal mot tidsplanen i controlTable. X godtas for et 2-bits signal med fasit XX. */
export function gradeSignal(step: Step, s: McSignal, answer: string | undefined): McMark {
  const right = controlTable[step][s]
  if (answer === undefined) return 'tom'
  if (answer === right || (right === 'XX' && answer === 'X')) return 'riktig'
  return right.includes('X') ? 'burde-vaert-x' : 'feil'
}

/** Eksamensregelen i kont 2026: 0,25 poeng per riktig signal, 0 for feil eller tomt. */
export const POINTS_PER_SIGNAL = 0.25

/** Hvilket steg et kontrollord hører til. */
export function stepFromControl(c: McPartial): Step | null {
  return allSteps.find((st) => mcSignals.every((s) => c[s] === controlTable[st][s])) ?? null
}

// ── Tilfeldige instruksjoner ────────────────────────────────

export function randomMc(rand: Rand, op: McOp = pick(rand, mcOps)): McInstr {
  const base = randomInstr(rand, op === 'srl' ? 'add' : op)
  const i: McInstr = { ...base, op }
  if (op === 'srl') {
    i.regs = [...i.regs]
    i.regs[i.rs1] = int(rand, 16, 255)
    i.regs[i.rs2] = int(rand, 1, 4)
  }
  return i
}
