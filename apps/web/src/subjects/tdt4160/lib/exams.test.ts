import { expect, test } from 'bun:test'
import { exams } from '../data/exams'
import { oldMaterialOf, scopeOf } from './exams'

test('hver oppgave utenfor pensum har et kjent navn på det gamle stoffet', () => {
  for (const e of exams) for (const s of e.sections) for (const p of s.problems) if (p.outOfScope) expect(`${e.id}:${p.id} ${oldMaterialOf(p)}`).not.toEndWith('annet')
})

test('en oppgave som bygger på en annen, er utenfor pensum bare når den andre er det', () => {
  for (const e of exams) {
    const ps = e.sections.flatMap((s) => s.problems)
    for (const p of ps) if (p.follows) expect(`${e.id}:${p.id} ${!!p.outOfScope}`).toBe(`${e.id}:${p.id} ${!!ps.find((q) => q.id === p.follows)?.outOfScope}`)
  }
})

test('settene med nytt pensum er hele pensum', () => {
  for (const e of exams.filter((e) => e.relevance === 1)) expect(scopeOf(e).out).toBe(0)
})
