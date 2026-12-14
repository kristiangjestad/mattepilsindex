import { expect, test } from 'bun:test'
import { place } from './ResizablePlayer'

test('vokser like mye til hver side når det er plass', () => {
  expect(place(800, { base: 600, left: 300, right: 300 })).toEqual({ width: 800, left: -100 })
})

test('står den skjevt, vokser den mot siden med plass og aldri ut av vinduet', () => {
  const room = { base: 600, left: 40, right: 500 }
  expect(place(800, room)).toEqual({ width: 800, left: -40 })
  expect(place(5000, room)).toEqual({ width: 1140, left: -40 })
})

test('smalere enn normal holder seg midt i', () => {
  expect(place(400, { base: 600, left: 0, right: 0 })).toEqual({ width: 400, left: 100 })
})
