// Bryter som hopper over stillhet i opptaket mens det spilles. Stillheten er regnet ut på forhånd (silence.ts), og
// Panopto får hoppet gjennom Embed API. Bryteren vises bare når opptaket har en stillhetsfil. Valget lagres som
// ui:hopp-stillhet. Hoppet telles som sett (onSkip), så «sett» fortsatt kan merkes av seg selv.
import { useEffect, useRef, useState, type RefObject } from 'react'
import { useHydrated, type Store } from '#/shared/state/store'
import { playbackSample, seekTo } from './panopto'
import { TAIL, fmtSaved, gapAt, parseSilence, type Gap } from './silence'

type Props = {
  store: Store
  frame: RefObject<HTMLIFrameElement | null>
  embedId: string
  /** Adressen til stillhetsfila, f.eks. /tdt4160/stillhet/<panopto-id>.json */
  src: string
  onSkip?: (from: number, to: number) => void
  className?: string
}

export function SkipSilence({ store, frame, embedId, src, onSkip, className }: Props) {
  const hydrated = useHydrated()
  const [stored, setStored] = store.useStored<boolean>('ui:hopp-stillhet', false)
  const on = hydrated && stored === true
  const [gaps, setGaps] = useState<Gap[]>()
  const [saved, setSaved] = useState(0)
  const latest = useRef({ on, gaps, onSkip })
  latest.current = { on, gaps, onSkip }

  useEffect(() => {
    setGaps(undefined)
    setSaved(0)
    const abort = new AbortController()
    fetch(src, { signal: abort.signal })
      .then((r) => (r.ok ? r.json() : undefined))
      .then((data) => setGaps(parseSilence(data)))
      .catch(() => {})
    return () => abort.abort()
  }, [src])

  useEffect(() => {
    // Tilstander rett etter et hopp kan ha det gamle tidspunktet.
    let pending: { to: number; at: number } | undefined
    const onMessage = (event: MessageEvent) => {
      const win = frame.current?.contentWindow ?? null
      const sample = playbackSample(event, win, embedId)
      const { on, gaps, onSkip } = latest.current
      if (!sample || !on || !gaps || sample.paused || sample.finished) return
      if (pending && sample.time < pending.to - 1 && performance.now() - pending.at < 2000) return
      pending = undefined
      const gap = gapAt(gaps, sample.time)
      if (!gap) return
      const to = gap[1] - TAIL
      seekTo(win, embedId, to)
      pending = { to, at: performance.now() }
      onSkip?.(sample.time, to)
      setSaved((s) => s + to - sample.time)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [frame, embedId])

  if (!gaps?.length) return null
  const total = gaps.reduce((sum, [a, b]) => sum + b - a, 0)

  return (
    <label className={`skip-silence${className ? ` ${className}` : ''}`} title={`Opptaket har ${fmtSaved(total)} stillhet`}>
      <input type="checkbox" role="switch" checked={on} disabled={!hydrated} onChange={(e) => setStored(e.target.checked)} />
      <span className="skip-silence-track" aria-hidden="true" />
      Hopp over stillhet
      {on && saved >= 1 && <span className="skip-silence-saved"> · spart {fmtSaved(saved)}</span>}
    </label>
  )
}
