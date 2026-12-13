import { expect, test } from 'bun:test'
import { searchSlides, searchTerms } from './slideSearch'

const text = {
  f1: ['Introduksjon', 'CPU time = instruction count × CPI × clock cycle', 'Amdahls lov'],
  f4: ['Datapath', 'Pipeline hazard og CPI', 'Forwarding løser data hazard', 'Hazard detection unit'],
}

test('alle ordene må stå på siden, uten hensyn til store bokstaver', () => {
  expect(searchSlides(text, 'cpi')).toEqual([
    { id: 'f1', pages: [{ page: 2, snippet: 'CPU time = instruction count × CPI × clock cycle' }] },
    { id: 'f4', pages: [{ page: 2, snippet: 'Pipeline hazard og CPI' }] },
  ])
  expect(searchSlides(text, 'data HAZARD').map((h) => [h.id, h.pages.map((p) => p.page)])).toEqual([['f4', [3]]])
})

test('flest treff først, og ingenting for korte søk', () => {
  expect(searchSlides(text, 'hazard').map((h) => h.id)).toEqual(['f4'])
  expect(searchSlides(text, 'a i a, cpi').length).toBe(0)
  expect(searchTerms(' x  ')).toEqual([])
})

test('lange sider kortes ned rundt treffet', () => {
  const long = { f2: [`${'a'.repeat(200)} register ${'b'.repeat(200)}`] }
  const s = searchSlides(long, 'register')[0].pages[0].snippet
  expect(s.startsWith('…') && s.endsWith('…') && s.includes('register')).toBe(true)
  expect(s.length).toBeLessThan(140)
})
