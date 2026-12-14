import { expect, test } from 'bun:test'
import { place, widthAt } from './ResizablePlayer'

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

test('venstre håndtak mot en kant uten plass vokser jevnt mot høyre i stedet for å hoppe til full bredde', () => {
  const room = { base: 600, left: 0, right: 400 }
  expect(Math.round(widthAt(-10, -1, 0, room, 320, 1000))).toBe(610)
  expect(Math.round(widthAt(-2000, -1, 0, room, 320, 1000))).toBe(1000)
})

test('høyre håndtak følger musa når den vokser til begge sider', () => {
  const room = { base: 600, left: 300, right: 300 }
  expect(Math.round(widthAt(700, 1, 0, room, 320, 1200))).toBe(800)
})
