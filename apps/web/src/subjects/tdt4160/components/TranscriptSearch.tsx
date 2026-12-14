// Søk i alle transkripsjonene på /transkripsjon: treffene per opptak, med tidspunkt som starter videoen der, og «Spør KI»
// med søkeadressen (transkripsjon/sok/<ord>.md) i selve bestillingen. ChatGPT åpner bare lenker som står i meldingen,
// ikke lenker den finner inne på en side, så adressen må være med der. Transkripsjonene hentes første gang man søker.
import { Link } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import { chatbotPrompt, clock, parseTranscript, searchBlocks, searchUrl, transcriptSrc, videoSearch, type Transcript } from '../data/transcripts'
import { parts, partTitle } from '../lib/videos'
import { AskAI } from './AskAI'

const MAX = 80

export function TranscriptSearch({ query, onQuery }: { query: string; onQuery: (q: string) => void }) {
  const [draft, setDraft] = useState(query)
  const [all, setAll] = useState<Map<string, Transcript> | 'feil' | undefined>()
  const q = draft.trim()
  // Hentes én gang, første gang det står noe i søkefeltet.
  const [wanted, setWanted] = useState(!!q)
  if (q && !wanted) setWanted(true)

  useEffect(() => {
    if (!wanted) return
    Promise.all(
      parts.map((p) =>
        fetch(transcriptSrc(p.id))
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => [p.id, parseTranscript(d)] as const),
      ),
    ).then(
      (rows) => setAll(new Map(rows.flatMap(([k, t]) => (t ? [[k, t] as const] : [])))),
      () => setAll('feil'),
    )
  }, [wanted])

  // Adressen (?q=) følger etter litt, så den ikke endres for hver bokstav.
  useEffect(() => {
    if (draft === query) return
    const t = setTimeout(() => onQuery(draft), 300)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft])

  const hits = useMemo(() => {
    if (typeof all !== 'object' || q.replace(/[\s,]/g, '').length < 2) return []
    return parts.flatMap((p) => {
      const t = all.get(p.id)
      const blocks = t ? searchBlocks(t, q) : []
      return blocks.length ? [{ p, blocks }] : []
    })
  }, [all, q])
  const total = hits.reduce((n, h) => n + h.blocks.length, 0)
  let left = MAX

  return (
    <div className="transcript stack" style={{ gap: 8 }}>
      <input
        className="input"
        type="search"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Søk i alle opptakene, f.eks. statisk multi-issue, forwarding"
        aria-label="Søk i alle transkripsjonene"
        autoComplete="off"
        spellCheck={false}
      />
      <p className="muted" style={{ margin: 0, fontSize: '0.8125rem' }}>
        Foreleseren snakker norsk og bruker ofte andre ord enn læreboka (VLIW kalles «statisk multi-issue»). Komma skiller alternativer.
      </p>
      {q && all === undefined && <p className="muted" role="status">Henter transkripsjonene …</p>}
      {all === 'feil' && <p className="muted" role="status">Fant ikke transkripsjonene.</p>}
      {typeof all === 'object' && q.replace(/[\s,]/g, '').length >= 2 && (
        <div className="row" role="status">
          <span className="muted" style={{ fontSize: '0.875rem' }}>
            {total ? `${total} avsnitt i ${hits.length} opptak${total > MAX ? `, de første ${MAX} vises` : ''}` : 'Ingen treff'}
          </span>
          {total > 0 && <AskAI prompt={chatbotPrompt(searchUrl(q), `det foreleseren sier om «${q}»`)} label={`«${q}»`} />}
        </div>
      )}
      {hits.map(({ p, blocks }) => {
        const shown = blocks.slice(0, Math.max(0, left))
        left -= shown.length
        if (!shown.length) return null
        return (
          <section key={p.id} className="stack" style={{ gap: 4 }}>
            <Link to="/tdt4160/transkripsjon/$id" params={{ id: p.id }} style={{ fontWeight: 700, fontSize: '0.875rem' }}>
              {partTitle(p)} ({blocks.length})
            </Link>
            <ol className="transcript-blocks">
              {shown.map(([sec, text]) => (
                <li key={sec}>
                  <Link to="/tdt4160/video/$id" params={{ id: p.lecture.id }} search={videoSearch(p.part, sec)} className="transcript-time" title="Spill av herfra">
                    {clock(sec)}
                  </Link>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </section>
        )
      })}
    </div>
  )
}
