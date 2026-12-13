// Henter teksten fra forelesnings-PDF-ene i TDT4160 (data/pdfs.ts) og skriver den per side til tekst.json, som søket på
// PDF-siden bruker (components/SlideSearch.tsx). Fila ligger i R2 ved siden av PDF-ene og hentes gjennom
// /api/lysbilder/tdt4160/tekst.json. Teksten er fra lysbildene til foreleser, så den skal aldri inn i repoet.
//
//   bun apps/web/scripts/slidetext.ts <utfil> [--last-opp]
//
// --last-opp legger fila i R2 (bøtta mattepils, tdt4160-h26/tekst.json) med wrangler. Kjør igjen når det kommer nye PDF-er.
import { writeFile } from 'node:fs/promises'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { pdfs } from '../src/subjects/tdt4160/data/pdfs'
import type { SlideText } from '../src/subjects/tdt4160/lib/slideSearch'

const [out, flag] = process.argv.slice(2)
if (!out) {
  console.error('Bruk: bun apps/web/scripts/slidetext.ts <utfil> [--last-opp]')
  process.exit(1)
}

const result: SlideText = {}
for (const pdf of pdfs) {
  const res = await fetch(pdf.url)
  if (!res.ok) {
    console.log(`${pdf.id}: ${res.status}, hoppes over`)
    continue
  }
  const task = getDocument({ data: new Uint8Array(await res.arrayBuffer()), useSystemFonts: true })
  const doc = await task.promise
  const pages: string[] = []
  for (let n = 1; n <= doc.numPages; n++) {
    const content = await (await doc.getPage(n)).getTextContent()
    const text = content.items
      .map((i) => ('str' in i ? i.str + (i.hasEOL ? '\n' : ' ') : ''))
      .join('')
      .replace(/[ \t]+/g, ' ')
      .replace(/\s*\n\s*/g, '\n')
      .trim()
    pages.push(text)
  }
  await task.destroy()
  result[pdf.id] = pages
  console.log(`${pdf.id}: ${pages.length} sider`)
}

await writeFile(out, JSON.stringify(result))
console.log(`Skrev ${out}`)

if (flag === '--last-opp') {
  const p = Bun.spawnSync(['bunx', 'wrangler', 'r2', 'object', 'put', 'mattepils/tdt4160-h26/tekst.json', '--file', out, '--content-type', 'application/json', '--remote'], { stdout: 'inherit', stderr: 'inherit' })
  process.exit(p.exitCode ?? 1)
}
