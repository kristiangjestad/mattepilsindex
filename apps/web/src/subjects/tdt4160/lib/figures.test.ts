import { expect, test } from 'bun:test'
import type { Figure } from '../data/types'
import { placeFigures } from './figures'

const fig = (src: string): Figure => ({ src, alt: src, w: 1, h: 1 })

test('figurene havner der {{figur}} står, og resten øverst', () => {
  const a = fig('a.webp')
  const b = fig('b.webp')
  const c = fig('c.webp')
  const r = placeFigures('Før\n\n{{figur:c.webp}}\n\nMidten\n\n{{figur}}\n\nEtter', [a, b, c])
  expect(r.top).toEqual([b])
  expect(r.parts).toEqual([
    { kind: 'md', text: 'Før' },
    { kind: 'fig', f: c },
    { kind: 'md', text: 'Midten' },
    { kind: 'fig', f: a },
    { kind: 'md', text: 'Etter' },
  ])
  expect(placeFigures('{{figur:x.webp}}', [a]).missing).toEqual(['{{figur:x.webp}}'])
  expect(placeFigures(undefined, [a]).top).toEqual([a])
})
