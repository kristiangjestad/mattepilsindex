import { expect, test } from 'bun:test'
import { problems } from '../data/exams'
import { seeded } from './drill/rand'
import { assemble } from './riscv'
import {
  askedSignals, controlTable, gradeSignal, mcAsm, mcEncode, mcKlassOf, mcOps, mcRun, mcSignals, mcSimulate, randomMc, startState,
  stepFromControl, stepsOf, allSteps, dataAddr, type McInstr,
} from './multicycle'

const word = (src: string) => new DataView(assemble(src).sections['.text'].buffer).getUint32(0, true)

test('maskinkoden er den samme som assembleren lager', () => {
  const rand = seeded(5)
  for (let n = 0; n < 140; n++) {
    const i = randomMc(rand, mcOps[n % mcOps.length])
    expect(mcEncode(i)).toBe(word(mcAsm(i)))
  }
})

test('kontrollordene for R-type er fasiten i kont 2026 4.1 (srl x3, x1, x2)', () => {
  const p = problems.find((x) => x.key === 'k26:4.1')
  expect(p?.problem.fields).toBeDefined()
  const steps = stepsOf.R
  for (const f of p!.problem.fields!) {
    const cycle = Number(f.row!.replace('Sykel ', ''))
    expect(`${f.row} ${f.label} = ${controlTable[steps[cycle - 1]][f.label as keyof (typeof controlTable)['hent']]}`).toBe(`${f.row} ${f.label} = ${f.answer}`)
  }
  expect(p!.problem.fields!.length).toBe(steps.length * askedSignals.length)
})

test('ordinær 2024 oppgave 3: add etter sykel 3', () => {
  const i: McInstr = { ...randomMc(seeded(1), 'add'), rd: 1, rs1: 2, rs2: 4 }
  const run = mcRun(i)
  const c3 = controlTable[run[2].step]
  expect([c3.IorD, c3.MemRead, c3.MemWrite, c3.IRWrite, c3.MemToReg, c3.RegWrite, c3.ALUSrcA, c3.ALUSrcB]).toEqual(['X', '0', '0', '0', 'X', '0', '1', '00'])
  const s = run[2].sim.after
  expect(s.pc).toBe(i.pc + 4)
  expect(s.ir).toBe(mcEncode(i))
  expect(s.mdr).toBeNull() // udefinert: minnet leses ikke
  expect(s.a).toBe(i.regs[2])
  expect(s.b).toBe(i.regs[4])
  expect(s.aluOut).toBe(i.regs[2] + i.regs[4])
})

test('riktige kontrollord gjør det instruksjonen skal', () => {
  const rand = seeded(9)
  for (let n = 0; n < 300; n++) {
    const i = randomMc(rand)
    const run = mcRun(i)
    const end = run[run.length - 1].sim.after
    const a = i.regs[i.rs1]
    const b = i.regs[i.rs2]
    const k = mcKlassOf(i.op)
    expect(run.length).toBe(k === 'lw' ? 5 : 4)
    expect(end.pc).toBe(i.pc + 4)
    const writes = run.map((r) => r.sim.regWrite).filter(Boolean)
    const mem = run.map((r) => r.sim.memWrite).filter(Boolean)
    if (k === 'R') {
      const want = { add: a + b, sub: a - b, and: a & b, or: a | b, srl: a >>> b }[i.op as 'add']
      expect(writes).toEqual([{ rd: i.rd, value: want }])
      expect(mem).toEqual([])
    }
    if (k === 'lw') {
      expect(writes).toEqual([{ rd: i.rd, value: i.memWord }])
      expect(mem).toEqual([])
    }
    if (k === 'sw') {
      expect(writes).toEqual([])
      expect(mem).toEqual([{ addr: dataAddr(i), value: b }])
    }
  }
})

test('X står bare der 0 og 1 gir samme resultat', () => {
  const rand = seeded(13)
  for (let n = 0; n < 60; n++) {
    const i = randomMc(rand)
    let s = startState(i)
    for (const step of stepsOf[mcKlassOf(i.op)]) {
      const c = controlTable[step]
      const want = mcSimulate(i, s, c, step)
      for (const sig of mcSignals) {
        if (!c[sig].includes('X')) continue
        for (const v of sig === 'ALUSrcB' || sig === 'ALUOp' ? ['00', '01', '10'] : ['0', '1']) {
          const got = mcSimulate(i, s, { ...c, [sig]: v }, step)
          // Det som skrives til registre og minne, og PC og IR, skal være det samme. ALUOut og MDR kan bli noe annet,
          // men de brukes ikke i neste steg der de er X.
          expect([got.regWrite, got.memWrite, got.after.pc, got.after.ir, got.after.regs]).toEqual([want.regWrite, want.memWrite, want.after.pc, want.after.ir, want.after.regs])
        }
      }
      s = want.after
    }
  }
})

test('retting og baklengs', () => {
  expect(gradeSignal('hent', 'ALUSrcB', '01')).toBe('riktig')
  expect(gradeSignal('dekod', 'ALUSrcB', 'X')).toBe('riktig')
  expect(gradeSignal('dekod', 'IorD', '0')).toBe('burde-vaert-x')
  expect(gradeSignal('hent', 'PCWrite', '0')).toBe('feil')
  expect(gradeSignal('hent', 'PCWrite', undefined)).toBe('tom')
  for (const st of allSteps) expect(stepFromControl(controlTable[st])).toBe(st)
  // Stegene har ulike kontrollord, også uten ALUOp.
  const keys = allSteps.map((st) => askedSignals.map((s) => controlTable[st][s]).join(' '))
  expect(new Set(keys).size).toBe(allSteps.length)
})
