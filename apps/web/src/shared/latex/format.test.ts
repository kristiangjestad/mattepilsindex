import { expect, test } from 'bun:test'
import { formatInsert, insideMath } from './format'

test('⌘B uten markering gir $\\textbf{}$ med markøren i krøllparentesene', () => {
  expect(formatInsert('Hei ', 4, 4, 'textbf')).toEqual({ insert: '$\\textbf{}$', from: 9, to: 9 })
})

test('markert tekst havner inne i krøllparentesene og blir stående markert', () => {
  const r = formatInsert('Husk forwarding nå', 5, 15, 'textbf')
  expect(r.insert).toBe('$\\textbf{forwarding}$')
  expect(r.insert.slice(r.from, r.to)).toBe('forwarding')
})

test('inne i en formel kommer det uten $', () => {
  expect(insideMath('$a + b', 4)).toBe(true)
  expect(insideMath('$a$ og ', 7)).toBe(false)
  expect(insideMath('koster \\$5 ', 10)).toBe(false)
  expect(formatInsert('$x = $', 5, 5, 'textit')).toEqual({ insert: '\\textit{}', from: 8, to: 8 })
})
