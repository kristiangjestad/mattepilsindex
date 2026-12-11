// Hjelpere for eksamenene og oppgavetypene: relevans, forekomster og fremdrift.
import { getProblem, problems, type ProblemRef } from '../data/exams'
import { store, type Level } from './store'
import type { Exam, Problem, Relevance, TaskType, TopicId } from '../data/types'

export const relevanceInfo: Record<Relevance, { name: string; short: string; blurb: string }> = {
  1: { name: 'Nytt pensum (fra H24)', short: 'Nytt pensum', blurb: 'Fra høsten 2024, da læreboka og emnet ble lagt om. Disse ligner mest på eksamen i år.' },
  2: { name: 'Samme faglærer, gammelt pensum', short: 'Annet pensum', blurb: 'Laget av nåværende emneansvarlig, men før omleggingen.' },
  3: { name: 'Eldre', short: 'Eldre', blurb: 'Annet pensum og andre faglærere, mye flervalg. God trening, men mindre relevant.' },
}

/** Forekomstene til en oppgavetype som finnes i dataene, nyeste eksamen først. */
export function occurrences(t: TaskType): ProblemRef[] {
  return t.occ.flatMap((k) => getProblem(k) ?? [])
}

export function problemsOfTopic(topic: TopicId, maxRelevance: Relevance = 3) {
  return problems.filter((p) => p.problem.topic === topic && p.exam.relevance <= maxRelevance)
}

export function knownOf(refs: ProblemRef[], levels: Record<string, Level | undefined>) {
  return refs.filter((r) => levels[r.key] === 2).length
}

/**
 * Skjul eksamensoppgaver utenfor pensum (Problem.outOfScope) på eksamenslista, eksamenssidene og temasidene.
 * På som standard.
 */
export function useOnlyScope() {
  return store.useStored<boolean>('ui:bare-pensum', true)
}

/** Kort navn på det gamle stoffet en oppgave utenfor pensum bygger på. Første treff gjelder. */
const oldMaterial: [RegExp, string][] = [
  [/Knot-60/, 'Knot-60'],
  [/Gruff 8/, 'Gruff 8'],
  [/UFF2/, 'UFF2'],
  [/IJVM/, 'IJVM'],
  [/Mandarax/, 'Mandarax'],
  [/ARM/, 'ARM-assembly'],
  [/buss|I2C/i, 'busser'],
]

export function oldMaterialOf(p: Problem) {
  return p.outOfScope ? (oldMaterial.find(([re]) => re.test(p.outOfScope!))?.[1] ?? 'annet') : undefined
}

/** Hvor mye av eksamenen som er pensum: antall oppgaver, og det gamle stoffet resten bygger på (flest oppgaver først). */
export function scopeOf(e: Exam) {
  const ps = e.sections.flatMap((s) => s.problems)
  const count = new Map<string, number>()
  for (const p of ps) {
    const m = oldMaterialOf(p)
    if (m) count.set(m, (count.get(m) ?? 0) + 1)
  }
  const out = ps.length - ps.filter((p) => !p.outOfScope).length
  return { total: ps.length, inScope: ps.length - out, out, share: ps.length ? (ps.length - out) / ps.length : 1, material: [...count].sort((a, b) => b[1] - a[1]).map(([m]) => m) }
}
