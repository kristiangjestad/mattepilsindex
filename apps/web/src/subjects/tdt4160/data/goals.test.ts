// Sjekker at læringsmålene henger sammen: unike nøkler, lysbilder som finnes og eksamensreferanser som peker på noe.
import { expect, test } from 'bun:test'
import { allPoints, examLink, goals, slideLink } from './goals'
import { topicIds } from './topics'

test('læringsmålene har unike id-er og nøkler, og alle punkter har tekst og svar', () => {
  const ids = goals.map((g) => g.id)
  expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
  const keys = allPoints.map((p) => p.key)
  expect(keys.filter((k, i) => keys.indexOf(k) !== i)).toEqual([])
  for (const { goal, point } of allPoints) {
    expect(topicIds).toContain(goal.topic)
    expect(point.id).toMatch(/^[a-z0-9-]+$/)
    expect(point.text.trim().length).toBeGreaterThan(0)
    expect(point.answer.trim().length).toBeGreaterThan(0)
  }
})

test('lysbildene og eksamensreferansene finnes', () => {
  const slides = goals.flatMap((g) => [...g.slides, ...g.points.flatMap((p) => p.slides ?? [])])
  expect(slides.filter((s) => !/^[a-z0-9]+:\d+(-\d+)?$/.test(s) || !slideLink(s))).toEqual([])
  const refs = goals.flatMap((g) => [...g.exam, ...g.points.flatMap((p) => p.exam ?? [])])
  expect(refs.filter((r) => !examLink(r))).toEqual([])
})

test('eksamensoppgavene på et punkt står også på målet (samme eksamen)', () => {
  const bad = goals.flatMap((g) => {
    const exams = new Set(g.exam.map((r) => r.split(':')[0]))
    return g.points.flatMap((p) => (p.exam ?? []).filter((r) => !exams.has(r.split(':')[0])).map((r) => `${g.id}.${p.id}: ${r}`))
  })
  expect(bad).toEqual([])
})
