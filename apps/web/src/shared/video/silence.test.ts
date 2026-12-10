import { expect, test } from 'bun:test'
import { fmtSaved, gapAt, parseSilence, type Gap } from './silence'

const gaps: Gap[] = [[10, 14], [30, 31.5], [60, 70]]

test('hopper bare inne i stillheten, med margin i begge ender', () => {
  expect(gapAt(gaps, 9)).toBeUndefined()
  expect(gapAt(gaps, 10.1)).toBeUndefined()
  expect(gapAt(gaps, 10.5)).toEqual([10, 14])
  expect(gapAt(gaps, 13.5)).toBeUndefined()
  expect(gapAt(gaps, 30.5)).toEqual([30, 31.5])
  expect(gapAt(gaps, 65)).toEqual([60, 70])
  expect(gapAt(gaps, 80)).toBeUndefined()
  expect(gapAt([], 5)).toBeUndefined()
})

test('leser fila og forkaster ugyldige stillheter', () => {
  expect(parseSilence({ version: 1, gaps: [[5, 8], [1, 2], [3, 3], [-1, 2], ['a', 4]] })).toEqual([[1, 2], [5, 8]])
  expect(parseSilence({ version: 2, gaps: [] })).toBeUndefined()
  expect(parseSilence(null)).toBeUndefined()
  expect(fmtSaved(42)).toBe('42 s')
  expect(fmtSaved(135)).toBe('2 min 15 s')
})
