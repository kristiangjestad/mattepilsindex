import { describe, expect, test } from 'bun:test'
import { assembly, pipelineExamples, simulatePipeline, type Program } from './pipeline'

const forwarding = { forwarding: true, branchInId: false }

describe('Femstegs samlebånd', () => {
  test('Les-bruk holder samme IF og ID én sykel og sender boblen videre', () => {
    const program: Program = {
      code: [
        { op: 'lw', rd: 5, rs1: 2, imm: 0 },
        { op: 'add', rd: 6, rs1: 5, rs2: 3 },
        { op: 'sub', rd: 7, rs1: 6, rs2: 4 },
      ],
      registers: { 3: 2, 4: 1 },
      memory: { 0: 10 },
    }
    const run = simulatePipeline(program, forwarding)
    const [, , detected, held, add, sub] = run.cycles
    expect(run.totalCycles).toBe(8)
    expect(detected.stall).toEqual({ reason: 'load-use', register: 5 })
    expect(held.slots.ID).toBe(detected.slots.ID)
    expect(held.slots.IF).toBe(detected.slots.IF)
    expect(held.slots.EX).toMatchObject({ kind: 'bubble', reason: 'stall' })
    expect(add.slots.MEM).toBe(held.slots.EX)
    expect(sub.slots.WB).toBe(held.slots.EX)
    expect(add.forwards).toEqual([{ from: 'MEM/WB', to: 'EX', register: 5, operand: 'rs1', value: 10 }])
    expect(sub.forwards).toEqual([{ from: 'EX/MEM', to: 'EX', register: 6, operand: 'rs1', value: 12 }])
    expect(run.registers[7]).toBe(11)

    const without = simulatePipeline(program, { ...forwarding, forwarding: false })
    expect(without.totalCycles).toBe(11)
    expect(without.cycles.filter((c) => c.stall).map((c) => c.number)).toEqual([3, 4, 6, 7])
    expect(without.cycles.every((c) => c.forwards.length === 0)).toBe(true)
    expect(without.registers[7]).toBe(11)
  })

  test('Prioriterer yngste produsent, sender begge operander og ignorerer x0', () => {
    const run = simulatePipeline({ code: [
      { op: 'addi', rd: 1, rs1: 0, imm: 1 },
      { op: 'addi', rd: 1, rs1: 0, imm: 2 },
      { op: 'add', rd: 2, rs1: 1, rs2: 1 },
      { op: 'addi', rd: 0, rs1: 2, imm: 4 },
      { op: 'sw', rs1: 0, rs2: 2, imm: 4 },
    ] }, forwarding)
    expect(run.totalCycles).toBe(9)
    expect(run.cycles[4].forwards.map(({ from, operand }) => [from, operand])).toEqual([
      ['EX/MEM', 'rs1'], ['EX/MEM', 'rs2'],
    ])
    expect(run.cycles[6].forwards).toEqual([{ from: 'MEM/WB', to: 'EX', register: 2, operand: 'rs2', value: 4 }])
    expect(run.registers[0]).toBe(0)
    expect(run.memory.get(4)).toBe(4)
  })

  test('Hopp i ID venter på ALU i EX og kan lese verdien fra EX/MEM sykelen etter', () => {
    const run = simulatePipeline({ code: [
      { op: 'addi', rd: 1, rs1: 0, imm: 1 },
      { op: 'beq', rs1: 1, rs2: 0, target: 3 },
      { op: 'addi', rd: 2, rs1: 0, imm: 2 },
    ] }, { ...forwarding, branchInId: true })
    expect(run.totalCycles).toBe(8)
    expect(run.cycles[2].stall).toEqual({ reason: 'raw', register: 1 })
    expect(run.cycles[3].forwards).toEqual([{ from: 'EX/MEM', to: 'ID', register: 1, operand: 'rs1', value: 1 }])
    expect(run.cycles[3].branch).toMatchObject({ taken: false, stage: 'ID' })
    expect(run.registers[2]).toBe(2)
  })

  test('Hopp i ID venter på en last til WB og forkaster bare IF', () => {
    const run = simulatePipeline({ code: [
      { op: 'lw', rd: 1, rs1: 0, imm: 0 },
      { op: 'beq', rs1: 1, rs2: 0, target: 3 },
      { op: 'sw', rs1: 0, rs2: 1, imm: 4 },
      { op: 'addi', rd: 2, rs1: 0, imm: 2 },
    ] }, { ...forwarding, branchInId: true })
    expect(run.cycles.filter((c) => c.stall).map((c) => c.number)).toEqual([3, 4])
    expect(run.cycles[4].flushed).toEqual(['IF'])
    expect(run.cycles[4].forwards).toEqual([])
    expect(run.cycles[5].slots.ID).toMatchObject({ kind: 'bubble', reason: 'flush' })
    expect(run.totalCycles).toBe(10)
    expect(run.memory.has(4)).toBe(false)
    expect(run.registers[2]).toBe(2)
  })

  test('Tatt hopp i EX forkaster begge yngre instruksjoner før de får sideeffekter', () => {
    const run = simulatePipeline({ code: [
      { op: 'beq', rs1: 0, rs2: 0, target: 3 },
      { op: 'sw', rs1: 0, rs2: 0, imm: 4 },
      { op: 'addi', rd: 1, rs1: 0, imm: 1 },
      { op: 'addi', rd: 2, rs1: 0, imm: 2 },
    ] }, forwarding)
    expect(run.cycles[2].flushed).toEqual(['IF', 'ID'])
    expect(run.cycles[3].slots.ID).toMatchObject({ kind: 'bubble', reason: 'flush' })
    expect(run.cycles[3].slots.EX).toMatchObject({ kind: 'bubble', reason: 'flush' })
    expect(run.totalCycles).toBe(8)
    expect(run.retired).toBe(2)
    expect(run.memory.has(4)).toBe(false)
    expect(run.registers.slice(1, 3)).toEqual([0, 2])
  })

  test('Løkke med samme timing som k26 5.3–5.5', () => {
    const original = pipelineExamples[1].program
    const reordered = pipelineExamples[2].program
    for (const [program, branchInId, total, stalls, penalty] of [
      [original, false, 35, 4, 6],
      [reordered, false, 31, 0, 6],
      [original, true, 32, 4, 3],
      [reordered, true, 28, 0, 3],
    ] as const) {
      const run = simulatePipeline(program, { ...forwarding, branchInId })
      expect(run.totalCycles).toBe(total)
      expect(run.cycles.filter((c) => c.stall)).toHaveLength(stalls)
      expect(run.cycles.reduce((sum, c) => sum + c.flushed.length, 0)).toBe(penalty)
      expect(run.cycles.flatMap((c) => c.branch?.taken === false ? [c.branch] : [])).toHaveLength(1)
      expect(run.retired).toBe(21)
      expect(run.registers[8]).toBe(21)
      expect(run.registers[5]).toBe(0)
    }
    const base = simulatePipeline(original, forwarding)
    expect(base.cycles.flatMap(({ slots, number }) =>
      slots.WB?.kind === 'instruction' && slots.WB.instruction.op === 'beq' ? [number] : [],
    )).toEqual([10, 18, 26, 34])
  })

  test('K26 uten fremoversending: siste andi venter på x5 etter at hoppet faller gjennom', () => {
    const program = pipelineExamples[1].program
    expect(assembly(program.code.at(-1)!)).toBe('andi x5, x5, 0x800')
    const run = simulatePipeline(program, { forwarding: false, branchInId: false })
    expect(run.totalCycles).toBe(40)
    const wait = run.cycles.find((cycle) =>
      cycle.slots.ID?.kind === 'instruction' && cycle.slots.ID.instruction.op === 'andi' && cycle.stall,
    )!
    expect(wait.stall).toEqual({ reason: 'raw', register: 5 })
    expect(wait.slots.MEM).toMatchObject({ kind: 'instruction', instruction: { op: 'addi', rd: 5 } })
    expect(wait.branch).toMatchObject({ taken: false, stage: 'EX' })
    expect(run.cycles[wait.number].slots.WB).toBe(wait.slots.MEM)
    expect(run.cycles[wait.number].stall).toBeNull()
    expect(run.registers[5]).toBe(0)
    expect(run.registers[8]).toBe(21)
  })

  test('andi bruker fortegnsutvidet 12-bits immediate', () => {
    const run = simulatePipeline({
      code: [{ op: 'andi', rd: 5, rs1: 5, imm: 0x800 }],
      registers: { 5: 0x12345abc },
    }, forwarding)
    expect(run.registers[5]).toBe(0x12345800)
  })

  test('Alle eksemplene får samme sluttverdier med alle innstillinger', () => {
    for (const { program } of pipelineExamples) {
      const reference = simulatePipeline(program, forwarding)
      for (const branchInId of [true, false]) {
        for (const forwarding of [true, false]) {
          const run = simulatePipeline(program, { forwarding, branchInId })
          expect(run.finished).toBe(true)
          expect(run.retired).toBe(reference.retired)
          expect(run.registers).toEqual(reference.registers)
          expect(run.memory).toEqual(reference.memory)
        }
      }
    }
  })
})
