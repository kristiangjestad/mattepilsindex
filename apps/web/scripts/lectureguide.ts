// Samler det som er hentet ut av TDT4160-opptakene (én JSON-fil per video, laget fra transkripsjonene) til
// src/subjects/tdt4160/data/lectureGuide.data.ts. Sjekker formen, at temaet og læringsmålet finnes, og at hvert
// tidspunkt er starten på et avsnitt i transkripsjonen. Det som ikke stemmer, hoppes over med en melding.
//
//   bun apps/web/scripts/lectureguide.ts <mappe med f8-1.json …> <mappe med transkripsjonene, F8-1.md …>
//
// Bare tekst med egne ord havner i repoet. Transkripsjonene selv ligger i R2 (scripts/transcripts.ts).
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Guide } from '../src/subjects/tdt4160/data/lectureGuide'
import { topics } from '../src/subjects/tdt4160/data/topics'
import { transcriptKeys } from '../src/subjects/tdt4160/data/transcripts'
import type { TopicId } from '../src/subjects/tdt4160/data/types'

const [dir, mdDir] = process.argv.slice(2)
if (!dir || !mdDir) {
  console.error('Bruk: bun apps/web/scripts/lectureguide.ts <analysemappe> <transkripsjonsmappe>')
  process.exit(1)
}

const fileName = (key: string) => (key.startsWith('gjest') ? 'Gjest' + key.slice(5) : key.startsWith('o') ? 'Ø' + key.slice(1) : key.toUpperCase()) + '.md'
const goals = new Set(topics.flatMap((t) => t.goals.map((g) => g.id)))
const isTopic = (v: unknown): v is TopicId => typeof v === 'string' && topics.some((t) => t.id === v)
const str = (v: unknown, max: number) => (typeof v === 'string' && v.trim() && v.trim().length <= max ? v.trim() : null)
const arr = (v: unknown) => (Array.isArray(v) ? (v as Record<string, unknown>[]) : [])

/** Ord som tyder på at et kort bare gir mening for den som har sett forelesningen. */
const LECTURE_REF = /\b(foreleser\w*|forelesning\w*|eksempelet|eksemplet|lysbilde\w*|tavla|denne prosessoren|Ripes-eksempl\w*)\b/i

const out: Record<string, Guide> = {}
let warnings = 0
const warn = (key: string, msg: string) => {
  warnings++
  console.log(`${key}: ${msg}`)
}

for (const key of transcriptKeys) {
  const file = join(dir, `${key}.json`)
  if (!existsSync(file)) {
    warn(key, 'mangler, hoppes over')
    continue
  }
  const raw = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown>
  const starts = new Set([...readFileSync(join(mdDir, fileName(key)), 'utf8').matchAll(/[?&]start=(\d+)\)/g)].map((m) => Number(m[1])))
  const at = (v: unknown, what: string) => {
    const t = Number(v)
    if (Number.isInteger(t) && starts.has(t)) return t
    warn(key, `${what}: tidspunktet ${String(v)} er ikke starten på et avsnitt`)
    return null
  }
  const topicOf = (v: unknown) => (isTopic(String(v)) ? (String(v) as TopicId) : null)

  const g: Guide = { chapters: [], moments: [], cards: [], examTips: [] }
  for (const c of arr(raw.chapters)) {
    const t = at(c.t, 'kapittel'), title = str(c.title, 60)
    if (t !== null && title) g.chapters.push({ t, title })
    else if (t !== null) warn(key, `kapittel uten gyldig tittel: ${JSON.stringify(c.title)}`)
  }
  for (const m of arr(raw.moments)) {
    const t = at(m.t, 'moment'), topic = topicOf(m.topic), what = str(m.what, 120), goal = String(m.goal ?? '')
    if (t === null) continue
    if (!topic || !what || !goals.has(goal) || !goal.startsWith(`T${topic}.`)) {
      warn(key, `moment med ugyldig tema/mål/tekst: ${JSON.stringify(m)}`)
      continue
    }
    g.moments.push({ topic, goal, t, what })
  }
  for (const c of arr(raw.cards)) {
    const t = at(c.t, 'kort'), topic = topicOf(c.topic), front = str(c.front, 300), back = str(c.back, 600)
    if (t === null) continue
    if (!topic || !front || !back) {
      warn(key, `kort med ugyldig tema eller tekst: ${JSON.stringify(c.front)}`)
      continue
    }
    // Et kort skal kunne besvares uten å ha sett forelesningen.
    const ref = `${front} ${back}`.match(LECTURE_REF)
    if (ref) warn(key, `kort viser til forelesningen («${ref[0]}»): ${front}`)
    g.cards.push({ topic, t, front, back })
  }
  for (const e of arr(raw.examTips)) {
    const t = at(e.t, 'eksamenstips'), text = str(e.text, 400)
    if (t !== null && text) g.examTips.push({ t, text })
  }
  g.chapters.sort((a, b) => a.t - b.t)
  g.moments.sort((a, b) => a.t - b.t)
  g.examTips.sort((a, b) => a.t - b.t)
  out[key] = g
  console.log(`${key}: ${g.chapters.length} kapitler, ${g.moments.length} steder, ${g.cards.length} kort, ${g.examTips.length} eksamenstips`)
}

const target = join(import.meta.dir, '../src/subjects/tdt4160/data/lectureGuide.data.ts')
writeFileSync(
  target,
  `// Laget av scripts/lectureguide.ts. Ikke rediger for hånd: rett i analysefilene og kjør skriptet igjen.\nimport type { Guide } from './lectureGuide'\n\nexport const guides: Record<string, Guide> = ${JSON.stringify(out, null, 2)}\n`,
)
console.log(`Skrev ${Object.keys(out).length} av ${transcriptKeys.length} opptak til ${target} (${warnings} meldinger)`)
