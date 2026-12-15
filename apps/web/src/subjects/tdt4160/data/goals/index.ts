// Læringsmålene T1.1–T7.3 slik læringsutbyttebeskrivelsen i emnet har dem, med et kort svar på hvert punkt, hva
// foreleseren la vekt på (fra lysbildene til F1–F13 og ønskereprisen), lysbildene og eksamensoppgavene. Siden er
// routes/tdt4160/maal.tsx, og markdownen står i ../../context.ts ('/maal').
import { exams, getExam, getProblem, problemAnchor } from '../exams'
import { getLecture, lectures, videoKey } from '../lectures'
import { guideOf } from '../lectureGuide'
import { pdfs } from '../pdfs'
import { goalsT1T2 } from './t1-t2'
import { goalsT3T4 } from './t3-t4'
import { goalsT5 } from './t5'
import { goalsT6T7 } from './t6-t7'
import type { Goal, GoalPoint, SlideRef } from './types'

export type { Goal, GoalPoint, SlideRef } from './types'

export const goals: Goal[] = [...goalsT1T2, ...goalsT3T4, ...goalsT5, ...goalsT6T7]

/** Nøkkelen egenvurderingen lagres på: 'T3.1.kontrollord'. */
export const pointKey = (g: Goal, p: GoalPoint) => `${g.id}.${p.id}`

export const allPoints = goals.flatMap((goal) => goal.points.map((point) => ({ goal, point, key: pointKey(goal, point) })))
export type PointRef = (typeof allPoints)[number]

/** Lysbildet som lenke til PDF-visningen på siden (/pdf?f=f4&s=28): navnet ('F4 s. 28–33'), forelesningen og første side. */
export function slideLink(ref: SlideRef) {
  const [id, pages] = ref.split(':')
  const lecture = getLecture(id)
  if (!lecture || !pdfs.some((p) => p.id === id)) return null
  const page = Number(pages.split('-')[0])
  return { lecture, label: `${lecture.code} s. ${pages.replace('-', '–')}`, f: id, s: page, path: `/pdf?f=${id}${page > 1 ? `&s=${page}` : ''}` }
}

/** En eksamensreferanse ('k26:6' er seksjon 6, 'k26:6.1' er oppgave 6.1) som lenke til eksamenssiden. */
export function examLink(ref: string) {
  const [id, part] = ref.split(':')
  const exam = getExam(id)
  if (!exam) return null
  const problem = getProblem(ref)
  if (problem) return { exam, label: `${id.toUpperCase()} ${part}`, hash: problemAnchor(part), title: problem.section.title }
  const section = exam.sections.find((s) => s.num === part)
  if (!section) return null
  return { exam, label: `${id.toUpperCase()} oppg. ${part}`, hash: `s-${part}`, title: section.title }
}

/**
 * Hvor viktig målet er på eksamen: antall av settene med dagens pensum (relevans 1) som har en oppgave på det.
 * Brukes til å sortere gjennomgangen og til merket på hvert mål.
 */
export function examWeight(g: Goal) {
  const recent = new Set(g.exam.map((r) => r.split(':')[0]).filter((id) => getExam(id)?.relevance === 1))
  return recent.size
}

/** Antall sett med dagens pensum, til «3 av 4 sett». */
export const recentExamCount = exams.filter((e) => e.relevance === 1).length

/** Stedene i opptakene der målet forklares (fra transkripsjonene, data/lectureGuide.ts), i rekkefølgen opptakene kom. */
export const momentsOfGoal = (id: string) =>
  lectures.flatMap((l) => l.videos.flatMap((_, i) => guideOf(videoKey(l, i + 1)).moments.filter((m) => m.goal === id).map((m) => ({ ...m, lecture: l, part: i + 1 }))))

