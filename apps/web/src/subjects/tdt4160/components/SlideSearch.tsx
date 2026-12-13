// Søket ved siden av PDF-lista: skriv et nøkkelord og se hvilke forelesninger og sider det står på, mens du skriver.
// Teksten hentes én gang (tekst.json, se scripts/slidetext.ts). Et treff åpner PDF-en på siden, med ordet merket.
import { Link } from '@tanstack/react-router'
import { Fragment, useEffect, useMemo, useState } from 'react'
import { pdfs, slideTextSrc } from '../data/pdfs'
import { searchSlides, searchTerms, type SlideText } from '../lib/slideSearch'

const order = pdfs.map((p) => p.id)
const byId = new Map(pdfs.map((p) => [p.id, p]))

export function SlideSearch({ query, onQuery }: { query: string; onQuery: (q: string) => void }) {
  const [text, setText] = useState<SlideText | 'feil' | undefined>()
  const [draft, setDraft] = useState(query)

  useEffect(() => {
    fetch(slideTextSrc)
      .then((r) => (r.ok ? (r.json() as Promise<SlideText>) : Promise.reject()))
      .then(setText, () => setText('feil'))
  }, [])

  // Adressen (?q=) følger etter litt, så den ikke endres for hver bokstav.
  useEffect(() => {
    if (draft === query) return
    const t = setTimeout(() => onQuery(draft), 300)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft])

  const hits = useMemo(() => (typeof text === 'object' ? searchSlides(text, draft, order) : []), [text, draft])
  const terms = searchTerms(draft)
  const total = hits.reduce((n, h) => n + h.pages.length, 0)

  return (
    <div className="slide-search stack" style={{ gap: 8 }}>
      <input
        className="input"
        type="search"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="F.eks. forwarding, cache, CPI"
        aria-label="Søk i lysbildene"
        autoComplete="off"
        spellCheck={false}
      />
      {text === undefined && <p className="muted" role="status">Henter teksten …</p>}
      {text === 'feil' && <p className="muted" role="status">Fant ikke teksten fra lysbildene.</p>}
      {typeof text === 'object' && terms.length > 0 && (
        <p className="muted" role="status" style={{ margin: 0 }}>
          {total ? `${total} sider i ${hits.length} forelesninger` : 'Ingen treff'}
        </p>
      )}
      <ol className="slide-hits">
        {hits.map((h) => {
          const pdf = byId.get(h.id)!
          return (
            <li key={h.id}>
              <Link to="/tdt4160/pdf" search={{ f: h.id, s: h.pages[0].page, q: draft }} className="slide-hit-head">
                <strong>{pdf.code}</strong> {pdf.title} <span className="muted">{h.pages.length} {h.pages.length === 1 ? 'side' : 'sider'}</span>
              </Link>
              <ul>
                {h.pages.map((p) => (
                  <li key={p.page}>
                    <Link to="/tdt4160/pdf" search={{ f: h.id, s: p.page, q: draft }}>
                      <span className="slide-hit-page">s. {p.page}</span> <Marked text={p.snippet} terms={terms} />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function Marked({ text, terms }: { text: string; terms: string[] }) {
  const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = text.split(new RegExp(`(${terms.map(escape).join('|')})`, 'gi'))
  return (
    <>
      {parts.map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>))}
    </>
  )
}
