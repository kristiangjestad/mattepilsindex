// Finner stillhet i Panopto-opptakene til et fag og skriver den til public/<fag>/stillhet/<panopto-id>.json, som
// «Hopp over stillhet» på videosidene bruker (src/shared/video/silence.ts). Bare tidspunktene lagres, aldri lyd.
//
//   bun apps/web/scripts/silence.ts <fag> <cookie-fil> [--alle]
//
// <cookie-fil> har Cookie-headeren fra en innlogget økt på ntnu.cloud.panopto.eu (DevTools → Network → en forespørsel
// til Panopto → Request Headers → Cookie). Den leses bare av dette scriptet og skal aldri inn i repoet.
// Opptak som allerede har en fil, hoppes over uten --alle. Krever ffmpeg.
//
// Lyden måles i vinduer på 0,1 s. Terskelen settes per opptak ut fra støygulvet (10. persentil) og vanlig tale (median),
// siden mikrofonen og rommet varierer. Stillhet kortere enn MIN_GAP sekunder tas ikke med.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { PANOPTO_ORIGIN } from '../src/shared/video/panopto'
import type { Gap, SilenceFile } from '../src/shared/video/silence'

const WINDOW = 0.1
const MIN_GAP = 1.5
/** Hvor langt opp fra støygulvet mot vanlig tale terskelen ligger. */
const LEVEL = 0.3

async function videoIds(code: string): Promise<string[]> {
  if (code === 'tdt4160') {
    const { lectures } = await import('../src/subjects/tdt4160/data/lectures')
    return lectures.flatMap((l) => l.videos.map((v) => v.panopto))
  }
  if (code === 'ttt4265') {
    const { videos } = await import('../src/subjects/ttt4265/data/videos')
    return videos.flatMap((v) => (v.panopto ? [v.panopto] : []))
  }
  throw new Error(`Kjenner ikke opptakene til ${code}. Legg faget til i videoIds().`)
}

/** Adressen til lyd og bilde for opptaket, slik Panoptos egen spiller henter den. */
async function streamUrl(id: string, cookie: string): Promise<string> {
  const res = await fetch(`${PANOPTO_ORIGIN}/Panopto/Pages/Viewer/DeliveryInfo.aspx`, {
    method: 'POST',
    headers: { cookie, 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ deliveryId: id, isEmbed: 'true', responseType: 'json' }),
  })
  if (!res.ok) throw new Error(`DeliveryInfo svarte ${res.status}`)
  const info = (await res.json()) as { ErrorCode?: number; ErrorMessage?: string; Delivery?: { PodcastStreams?: { StreamUrl?: string }[]; Streams?: { StreamUrl?: string }[] } }
  if (info.ErrorCode) throw new Error(`Panopto: ${info.ErrorMessage ?? info.ErrorCode} (er cookien gammel?)`)
  const url = info.Delivery?.PodcastStreams?.[0]?.StreamUrl ?? info.Delivery?.Streams?.[0]?.StreamUrl
  if (!url) throw new Error('fant ingen strøm i DeliveryInfo')
  return url
}

/** RMS-nivå i dB per vindu. */
async function levels(url: string, cookie: string): Promise<number[]> {
  const proc = Bun.spawn(
    ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-headers', `Cookie: ${cookie}\r\n`, '-i', url, '-vn',
      '-af', `aformat=channel_layouts=mono,aresample=16000,asetnsamples=n=${16000 * WINDOW},astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level:file=-`, '-f', 'null', '-'],
    { stdout: 'pipe', stderr: 'pipe' },
  )
  const [out, err, code] = await Promise.all([new Response(proc.stdout).text(), new Response(proc.stderr).text(), proc.exited])
  if (code !== 0) throw new Error(`ffmpeg: ${err.trim().split('\n').at(-1)}`)
  return [...out.matchAll(/RMS_level=(-?[\d.]+|-inf)/g)].map((m) => (m[1] === '-inf' ? -120 : Number(m[1])))
}

export function findGaps(db: number[]): { gaps: Gap[]; threshold: number } {
  const sorted = [...db].sort((a, b) => a - b)
  const at = (p: number) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))] ?? -120
  const floor = at(0.1)
  const speech = at(0.5)
  const threshold = floor + LEVEL * (speech - floor)
  const gaps: Gap[] = []
  let start = -1
  db.forEach((v, i) => {
    if (v < threshold) {
      if (start < 0) start = i
    } else if (start >= 0) {
      if ((i - start) * WINDOW >= MIN_GAP) gaps.push([round(start * WINDOW), round(i * WINDOW)])
      start = -1
    }
  })
  if (start >= 0 && (db.length - start) * WINDOW >= MIN_GAP) gaps.push([round(start * WINDOW), round(db.length * WINDOW)])
  return { gaps, threshold }
}

const round = (n: number) => Math.round(n * 10) / 10

if (import.meta.main) {
  const [code, cookieFile, ...flags] = process.argv.slice(2)
  if (!code || !cookieFile) {
    console.error('Bruk: bun apps/web/scripts/silence.ts <fag> <cookie-fil> [--alle]')
    process.exit(1)
  }
  const raw = (await readFile(cookieFile, 'utf8')).trim().replace(/^cookie:\s*/i, '')
  // Bare verdien av innloggingscookien holder også.
  const cookie = raw.includes('=') ? raw : `.ASPXAUTH=${raw}`
  const dir = join(import.meta.dir, '..', 'public', code, 'stillhet')
  await mkdir(dir, { recursive: true })
  let failed = 0
  for (const id of await videoIds(code)) {
    const file = join(dir, `${id}.json`)
    if (existsSync(file) && !flags.includes('--alle')) continue
    try {
      const db = await levels(await streamUrl(id, cookie), cookie)
      const { gaps, threshold } = findGaps(db)
      const total = gaps.reduce((s, [a, b]) => s + b - a, 0)
      await writeFile(file, `${JSON.stringify({ version: 1, gaps } satisfies SilenceFile)}\n`)
      console.log(`${id}: ${gaps.length} stillheter, ${Math.round(total)} av ${Math.round(db.length * WINDOW)} s (terskel ${threshold.toFixed(1)} dB)`)
    } catch (e) {
      failed++
      console.error(`${id}: ${(e as Error).message}`)
    }
  }
  if (failed) process.exit(1)
}
