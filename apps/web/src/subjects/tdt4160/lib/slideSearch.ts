// Søk i teksten fra forelesnings-PDF-ene (tekst.json fra scripts/slidetext.ts). En side treffer når alle ordene i søket
// står på den, uten hensyn til store og små bokstaver. Forelesningene med flest treff kommer først.

/** PDF-id → teksten på hver side (side 1 først). */
export type SlideText = Record<string, string[]>

export type SlideHit = { id: string; pages: { page: number; snippet: string }[] }

const SNIPPET = 60

export const searchTerms = (query: string) => query.toLowerCase().split(/\s+/).filter((t) => t.length >= 2)

function snippet(text: string, at: number, length: number) {
  const start = Math.max(0, at - SNIPPET)
  const end = Math.min(text.length, at + length + SNIPPET)
  const flat = (s: string) => s.replace(/\s+/g, ' ')
  return `${start > 0 ? '…' : ''}${flat(text.slice(start, end)).trim()}${end < text.length ? '…' : ''}`
}

export function searchSlides(text: SlideText, query: string, order: string[] = Object.keys(text)): SlideHit[] {
  const terms = searchTerms(query)
  if (!terms.length) return []
  const hits: SlideHit[] = []
  for (const id of order) {
    const pages = (text[id] ?? []).flatMap((t, i) => {
      const lower = t.toLowerCase()
      if (!terms.every((term) => lower.includes(term))) return []
      return [{ page: i + 1, snippet: snippet(t, lower.indexOf(terms[0]), terms[0].length) }]
    })
    if (pages.length) hits.push({ id, pages })
  }
  return hits.sort((a, b) => b.pages.length - a.pages.length)
}
