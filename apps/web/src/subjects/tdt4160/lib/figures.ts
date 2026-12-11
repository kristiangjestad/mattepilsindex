// Plasserer eksamensfigurene i teksten: en linje med bare `{{figur}}` (neste figur) eller `{{figur:<src>}}` i
// `context` eller `q` setter figuren der, som i PDF-en. Figurer uten plassholder kommer først.
import type { Figure } from '../data/types'

export type FigurePart = { kind: 'md'; text: string } | { kind: 'fig'; f: Figure }

const MARKER = /^\{\{figur(?::([^}]+))?\}\}$/

export function placeFigures(text: string | undefined, figures: Figure[] = []): { top: Figure[]; parts: FigurePart[]; missing: string[] } {
  const parts: FigurePart[] = []
  const placed = new Set<Figure>()
  const missing: string[] = []
  let chunk: string[] = []
  const flush = () => {
    const t = chunk.join('\n').trim()
    if (t) parts.push({ kind: 'md', text: t })
    chunk = []
  }
  // Plassholdere uten navn tar figurene som ikke er navngitt andre steder, i rekkefølge.
  const named = new Set([...(text ?? '').matchAll(/^\{\{figur:([^}]+)\}\}$/gm)].map((m) => m[1].trim()))
  const unnamed = figures.filter((f) => !named.has(f.src))
  for (const line of (text ?? '').split('\n')) {
    const m = MARKER.exec(line.trim())
    if (!m) {
      chunk.push(line)
      continue
    }
    flush()
    const f = m[1] ? figures.find((x) => x.src === m[1].trim()) : unnamed.find((x) => !placed.has(x))
    if (!f) missing.push(line.trim())
    else {
      placed.add(f)
      parts.push({ kind: 'fig', f })
    }
  }
  flush()
  return { top: figures.filter((f) => !placed.has(f)), parts, missing }
}
