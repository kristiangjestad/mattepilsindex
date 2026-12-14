// Transkripsjonen av ett opptak (data/transcripts.ts): avsnitt med tidspunkt, og et søk som viser bare avsnittene med
// ordene. Under videoen starter et trykk på tidspunktet spilleren der (onSeek). Ellers lenker tidspunktet til videosiden.
import { Link } from '@tanstack/react-router'
import { Fragment, useEffect, useMemo, useState } from 'react'
import { clock, parseTranscript, searchBlocks, transcriptSrc, videoSearch, type Transcript as Data } from '../data/transcripts'
import type { Part } from '../lib/videos'

export function useTranscript(key: string) {
  const [data, setData] = useState<{ key: string; t: Data | 'feil' } | undefined>()
  useEffect(() => {
    let live = true
    fetch(transcriptSrc(key))
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => parseTranscript(d) ?? Promise.reject())
      .then(
        (t) => live && setData({ key, t }),
        () => live && setData({ key, t: 'feil' }),
      )
    return () => {
      live = false
    }
  }, [key])
  return data?.key === key ? data.t : undefined
}

/** Ordene i søket merket i teksten. */
function Marked({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  return (
    <>
      {text.split(re).map((s, i) => (i % 2 ? <mark key={i}>{s}</mark> : <Fragment key={i}>{s}</Fragment>))}
    </>
  )
}

export function Transcript({ part, onSeek }: { part: Part; onSeek?: (sec: number) => void }) {
  const t = useTranscript(part.id)
  const [query, setQuery] = useState('')
  const blocks = useMemo(() => (typeof t === 'object' ? searchBlocks(t, query) : []), [t, query])
  const terms = query.toLowerCase().split(/[\s,]+/).filter(Boolean)

  if (t === undefined) return <p className="muted" role="status">Henter transkripsjonen …</p>
  if (t === 'feil') return <p className="muted" role="status">Fant ikke transkripsjonen av dette opptaket.</p>

  return (
    <div className="transcript stack" style={{ gap: 8 }}>
      <input
        className="input"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Søk i det som blir sagt, f.eks. forwarding"
        aria-label="Søk i transkripsjonen"
        autoComplete="off"
        spellCheck={false}
      />
      {terms.length > 0 && (
        <p className="muted" role="status" style={{ margin: 0 }}>
          {blocks.length ? `${blocks.length} av ${t.blocks.length} avsnitt` : 'Ingen treff'}
        </p>
      )}
      <ol className="transcript-blocks">
        {blocks.map(([sec, text]) => (
          <li key={sec}>
            {onSeek ? (
              <button type="button" className="transcript-time" onClick={() => onSeek(sec)} title="Spill av herfra">
                {clock(sec)}
              </button>
            ) : (
              <Link to="/tdt4160/video/$id" params={{ id: part.lecture.id }} search={videoSearch(part.part, sec)} className="transcript-time" title="Spill av herfra">
                {clock(sec)}
              </Link>
            )}
            <span className={text ? undefined : 'muted'}>{text ? <Marked text={text} terms={terms} /> : '(ingen tale)'}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
