// Transkripsjonene av forelesningsopptakene (Whisper, høsten 2026), én per video med samme nøkkel som «sett»: f4-1,
// f4-2, o1-1. Foreleseren har gitt lov til å publisere dem. Teksten ligger i R2 ved siden av PDF-ene
// (scripts/transcripts.ts lager og laster opp filene), aldri i repoet. Siden henter dem gjennom
// /api/transkripsjon/tdt4160/<nøkkel>.json (lib/slidesProxy.ts), og konteksten rett fra R2.
import { pdfBase } from './pdfs'
import { lectures, panoptoViewer, videoKey } from './lectures'

/** Ett avsnitt: sekunder fra start og teksten. Tom tekst betyr at det ikke ble sagt noe (pause, oppgaveløsning). */
export type TranscriptBlock = [number, string]
export type Transcript = { v: 1; blocks: TranscriptBlock[] }

/** Én per video, i samme rekkefølge som opptakene. */
export const transcriptKeys = lectures.flatMap((l) => l.videos.map((_, i) => videoKey(l, i + 1)))

export const transcriptUrl = (key: string) => `${pdfBase}/transkripsjoner/${key}.json`
export const TRANSCRIPT_PATH = '/api/transkripsjon/tdt4160/'
export const transcriptSrc = (key: string) => `${TRANSCRIPT_PATH}${key}.json`

const site = 'https://tdt4160.mattepils.no'
/** Lenken man gir sin egen chatbot: alle opptakene, med lenke til hver transkripsjon som markdown. */
export const transcriptIndexUrl = `${site}/transkripsjon.md`
export const transcriptPageUrl = (key: string) => `${site}/transkripsjon/${key}.md`
/** Søk i alle transkripsjonene som markdown (context.ts, '/transkripsjon/sok/$q'). */
export const searchUrl = (q: string) => `${site}/transkripsjon/sok/${encodeURIComponent(q.trim())}.md`
/** Bestillingen «Spør KI»-knappene sender: lenken og hva chatboten skal gjøre med den. */
export const chatbotPrompt = (url: string, what: string) =>
  `Les ${url}. Det er transkripsjoner av ${what} i TDT4160 Datamaskiner ved NTNU (automatisk transkribert med Whisper, så faguttrykk kan være feilstavet). Svar på spørsmålene mine ut fra det foreleseren sier, og vis til tidspunktene. Mitt første spørsmål: `

/** «12:05», eller «1:02:05» over en time. */
export function clock(sec: number) {
  const s = Math.floor(sec)
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return s >= 3600 ? `${Math.floor(s / 3600)}:${mm}:${ss}` : `${mm}:${ss}`
}

/** Godtar bare formen over, så en feil fil gir «fant ikke» i stedet for en krasj. */
export function parseTranscript(data: unknown): Transcript | null {
  if (!data || typeof data !== 'object' || (data as Transcript).v !== 1 || !Array.isArray((data as Transcript).blocks)) return null
  const blocks = (data as Transcript).blocks
  return blocks.every((b) => Array.isArray(b) && typeof b[0] === 'number' && typeof b[1] === 'string') ? { v: 1, blocks } : null
}

/** Ord i hele teksten. */
export const wordCount = (t: Transcript) => t.blocks.reduce((n, [, text]) => n + (text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0), 0)

/** Markdown for chatboter: hvert avsnitt starter med tidspunktet, som lenker til samme sted i Panopto. */
export function transcriptMarkdown(t: Transcript, panopto: string) {
  return t.blocks.map(([sec, text]) => `[${clock(sec)}](${panoptoViewer(panopto)}&start=${Math.floor(sec)}) ${text || '*(ingen tale)*'}`).join('\n\n')
}

/**
 * Avsnittene som passer til søket, uten hensyn til store og små bokstaver. Komma skiller alternativer, og et avsnitt
 * passer hvis det har alle ordene i ett av dem: «vliw, statisk multi-issue».
 */
export function searchBlocks(t: Transcript, query: string) {
  const alts = query
    .toLowerCase()
    .split(',')
    .map((a) => a.split(/\s+/).filter(Boolean))
    .filter((a) => a.length)
  if (!alts.length) return t.blocks
  return t.blocks.filter(([, text]) => {
    const lower = text.toLowerCase()
    return alts.some((words) => words.every((w) => lower.includes(w)))
  })
}

/** Videoen en nøkkel hører til, til lenker: '/video/f4' og ?time=2 for andre time. */
export const videoSearch = (part: number, sec?: number) => ({ ...(part === 2 ? { time: 2 } : {}), ...(sec === undefined ? {} : { t: Math.floor(sec) }) })
