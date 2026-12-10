// Fartsvelger for Panopto-spilleren, 0,25× til 5×. Valget lagres som ui:video-fart og settes på nytt hver gang
// spilleren lastes (ny video, nytt tidspunkt). Panopto får farten gjennom Embed API (setSpeed i panopto.ts).
import { useEffect, useRef, useState, type RefObject } from 'react'
import { useHydrated, type Store } from '#/shared/state/store'
import { SPEEDS, playerSpeed, setSpeed } from './panopto'

const fmt = (n: number) => `${String(n).replace('.', ',')}×`

export function SpeedControl({ store, frame, embedId, className }: { store: Store; frame: RefObject<HTMLIFrameElement | null>; embedId: string; className?: string }) {
  const hydrated = useHydrated()
  const [stored, setStored] = store.useStored<number>('ui:video-fart', 1)
  const speed = hydrated && SPEEDS.includes(stored) ? stored : 1
  const want = useRef(speed)
  want.current = speed
  // Spilleren farten sist ble sendt til. En ny iframe har nytt vindu og får farten når den sender sin første tilstand.
  const applied = useRef<Window | null>(null)
  const [actual, setActual] = useState<number>()
  // Tilstander rett etter en kommando kan ha den gamle farten.
  const sentAt = useRef(0)
  const send = (win: Window | null, next: number) => {
    sentAt.current = performance.now()
    setSpeed(win, embedId, next)
  }

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const win = frame.current?.contentWindow ?? null
      const reported = playerSpeed(event, win, embedId)
      if (reported === undefined) return
      if (applied.current !== win) {
        applied.current = win
        if (Math.abs(reported - want.current) > 0.01) send(win, want.current)
        setActual(undefined)
        return
      }
      if (performance.now() - sentAt.current > 2000) setActual(reported)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [frame, embedId])

  const change = (next: number) => {
    setStored(next)
    want.current = next
    setActual(undefined)
    if (applied.current && applied.current === frame.current?.contentWindow) send(applied.current, next)
  }
  const differs = actual !== undefined && Math.abs(actual - speed) > 0.01

  return (
    <label className={className}>
      Fart{' '}
      <select value={speed} disabled={!hydrated} onChange={(e) => change(Number(e.target.value))}>
        {SPEEDS.map((s) => <option key={s} value={s}>{fmt(s)}</option>)}
      </select>
      {differs && <span title="Farten Panopto sier den spiller i"> · Panopto: {fmt(actual)}</span>}
    </label>
  )
}
