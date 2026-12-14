// Gjør Whisper-transkripsjonene av TDT4160-opptakene (Markdown, én fil per video: F4-1.md, Ø1-1.md, Gjest-1.md) om til
// JSON for siden (data/transcripts.ts) og legger dem i R2 (bøtta mattepils, tdt4160-h26/transkripsjoner/<nøkkel>.json).
// Mappa med Markdown-filene ligger lokalt og skal aldri inn i repoet.
//
//   bun apps/web/scripts/transcripts.ts <mappe> <utmappe> [--last-opp]
//
// Hvert avsnitt i Markdown-fila starter med «[mm:ss](…&start=<sekunder>)». «*(ingen tale)*» blir tom tekst.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { transcriptKeys, type Transcript } from '../src/subjects/tdt4160/data/transcripts'

const [dir, out, flag] = process.argv.slice(2)
if (!dir || !out) {
  console.error('Bruk: bun apps/web/scripts/transcripts.ts <mappe> <utmappe> [--last-opp]')
  process.exit(1)
}

/** f4-1 → F4-1.md, o1-1 → Ø1-1.md, gjest-1 → Gjest-1.md */
const fileName = (key: string) => (key.startsWith('gjest') ? 'Gjest' + key.slice(5) : key.startsWith('o') ? 'Ø' + key.slice(1) : key.toUpperCase()) + '.md'

await mkdir(out, { recursive: true })
const written: string[] = []
for (const key of transcriptKeys) {
  let md: string
  try {
    md = await readFile(join(dir, fileName(key)), 'utf8')
  } catch {
    console.log(`${key}: fant ikke ${fileName(key)}, hoppes over`)
    continue
  }
  const blocks: Transcript['blocks'] = []
  for (const m of md.matchAll(/^\[\d+:\d{2}\]\([^)]*[?&]start=(\d+)\)(.*)$/gm)) {
    const text = m[2].trim()
    blocks.push([Number(m[1]), text === '*(ingen tale)*' ? '' : text])
  }
  if (blocks.length < 3) throw new Error(`${key}: bare ${blocks.length} avsnitt, er fila riktig?`)
  const t: Transcript = { v: 1, blocks }
  const file = join(out, `${key}.json`)
  await writeFile(file, JSON.stringify(t))
  written.push(key)
  console.log(`${key}: ${blocks.length} avsnitt`)
}
console.log(`Skrev ${written.length} av ${transcriptKeys.length} til ${out}`)

if (flag === '--last-opp') {
  for (const id of written) {
    const r = Bun.spawnSync(['bunx', 'wrangler', 'r2', 'object', 'put', `mattepils/tdt4160-h26/transkripsjoner/${id}.json`, '--file', join(out, `${id}.json`), '--content-type', 'application/json; charset=utf-8', '--remote'], { stdout: 'inherit', stderr: 'inherit' })
    if (r.exitCode) process.exit(r.exitCode)
  }
}
