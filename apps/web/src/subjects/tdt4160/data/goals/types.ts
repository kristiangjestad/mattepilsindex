import type { TopicId } from '../types'

/**
 * Et lysbilde eller en rekke lysbilder i forelesnings-PDF-ene: '<forelesning>:<side>' eller '<forelesning>:<fra>-<til>',
 * f.eks. 'f13:34' eller 'f4:28-33'. Forelesningen er id-en i data/lectures.ts. Sidetallet er siden i PDF-en.
 */
export type SlideRef = string

/** Ett punkt i læringsutbyttet, slik emnebeskrivelsen har det. */
export type GoalPoint = {
  /** Kort slug, unik innen målet. Endres aldri: egenvurderingen lagres på `<mål>.<id>`, f.eks. 'T3.1.kontrollord'. */
  id: string
  /** Punktet slik læringsutbyttebeskrivelsen formulerer det (uten «Studenten skal kunne»). */
  text: string
  /** Md. Det du må kunne si eller gjøre, kort og eksamensrettet. Leses på et halvt minutt. */
  answer: string
  /** Md. Hva foreleseren la vekt på i forelesningene: vinklingen, quizene, ønskereprisen og hva som hører til senere emner. */
  said?: string
  /** Lysbildene punktet bygger på. */
  slides?: SlideRef[]
  /** Eksamensoppgaver som prøver akkurat dette punktet: '<eksamen>:<oppgave>' eller '<eksamen>:<seksjon>' (hele seksjonen). */
  exam?: string[]
}

/** Et læringsmål (T1.1 … T7.3) med punktene sine. */
export type Goal = {
  /** 'T3.1'. */
  id: string
  title: string
  topic: TopicId
  /** Pensum i P&H, f.eks. '4.1–4.4'. */
  chapters: string
  /** Oppgavene i boka som læringsutbyttebeskrivelsen anbefaler. */
  book: string[]
  /** Lysbildene for hele målet, i forelesningsrekkefølge. */
  slides: SlideRef[]
  /**
   * Eksamensoppgavene læringsutbyttebeskrivelsen viser til for målet: '<eksamen>:<seksjon>' eller '<eksamen>:<oppgave>'.
   * Tom liste betyr «ingen spesielt relevante».
   */
  exam: string[]
  points: GoalPoint[]
}
