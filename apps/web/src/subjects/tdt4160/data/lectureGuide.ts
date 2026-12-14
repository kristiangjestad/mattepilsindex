// Det som er hentet ut av forelesningsopptakene, med egne ord: kapitler i hvert opptak, stedene der læringsmålene
// forklares, flashkort og det foreleseren sier om eksamen. Lages fra transkripsjonene (data/transcripts.ts) med
// scripts/lectureguide.ts, som skriver lectureGuide.data.ts. Nøkkelen er videoen: 'f8-1', 'o3-1'.
import { guides } from './lectureGuide.data'
import { lectures, partName, videoKey, type Lecture } from './lectures'
import type { TopicId } from './types'

export type Chapter = { t: number; title: string }
/** Et sted der et læringsmål (goal, 'T5.1') blir forklart eller et eksamenseksempel regnes. */
export type Moment = { topic: TopicId; goal: string; t: number; what: string }
export type LectureCard = { topic: TopicId; t: number; front: string; back: string }
export type ExamTip = { t: number; text: string }
export type Guide = { chapters: Chapter[]; moments: Moment[]; cards: LectureCard[]; examTips: ExamTip[] }

export { guides }

const empty: Guide = { chapters: [], moments: [], cards: [], examTips: [] }
export const guideOf = (key: string): Guide => guides[key] ?? empty

/** «F8, første time» / «Ø3» / «Gjesteforelesningen»: hvor noe er sagt, kort. */
export function whereName(l: Lecture, part: number) {
  const name = l.kind === 'gjest' ? 'Gjesteforelesningen' : l.code
  const p = partName(l, part)
  return p ? `${name}, ${p.toLowerCase()}` : name
}

/** Adressen på siden til et tidspunkt i et opptak (for markdown og flashkort): /video/f8?time=2&t=750 */
export const videoHref = (l: Lecture, part: number, t: number) => `/video/${l.id}?${part === 2 ? 'time=2&' : ''}t=${Math.floor(t)}`

/** Stedene i alle opptakene der temaet forklares, i rekkefølgen opptakene kom. */
export const momentsOfTopic = (topic: TopicId) =>
  lectures.flatMap((l) => l.videos.flatMap((_, i) => guideOf(videoKey(l, i + 1)).moments.filter((m) => m.topic === topic).map((m) => ({ ...m, lecture: l, part: i + 1 }))))

/** Flashkortene fra alle opptakene, med hvor de kommer fra. */
export const lectureCards = lectures.flatMap((l) => l.videos.flatMap((_, i) => guideOf(videoKey(l, i + 1)).cards.map((c) => ({ ...c, key: videoKey(l, i + 1), lecture: l, part: i + 1 }))))

/** Alt foreleseren sier om eksamen, per opptak i rekkefølgen opptakene kom. Opptak uten tips er utelatt. */
export const examTipsByPart = lectures.flatMap((l) =>
  l.videos.flatMap((_, i) => {
    const tips = guideOf(videoKey(l, i + 1)).examTips
    return tips.length ? [{ key: videoKey(l, i + 1), lecture: l, part: i + 1, tips }] : []
  }),
)
