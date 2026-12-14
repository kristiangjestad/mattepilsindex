// Videospilleren med håndtak på begge sider: dra for å velge bredden selv. Spilleren vokser ut i margene, helst like
// mye til hver side, men aldri inn under chatten eller utenfor vinduet: står den skjevt på siden (lysbildene på /pdf),
// vokser den mer mot den siden det er plass. Underveis fester den seg til «Normal», «Passer skjermen» (hele innholdet
// synlig i høyden) og «Full bredde». Dobbeltklikk på et håndtak gir normal størrelse.
// Bredden lagres i piksler under `storageKey` (0 = normal), siden den hører til skjermen og ikke til innholdet.
// Lysbildene (SlideViewer) bruker den samme, med egen nøkkel og uten raden med verktøy under.
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useHydrated } from '#/shared/state/store'
import { store } from '../lib/store'

const MIN = 320
const SNAP = 16
const STEP = 32
/** Luft mellom spilleren og kanten av vinduet (eller chatten). */
const EDGE = 24

/** Den vanlige bredden og hvor mye plass det er på hver side av den. */
type Room = { base: number; left: number; right: number }
type Bounds = { min: number; max: number; fit: number; snaps: { w: number; label: string }[] }

function measure(stage: HTMLElement): Room | null {
  const parent = stage.parentElement
  if (!parent) return null
  const ps = getComputedStyle(parent)
  const pr = parent.getBoundingClientRect()
  const start = pr.left + parseFloat(ps.borderLeftWidth) + parseFloat(ps.paddingLeft)
  const base = parent.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight)
  // Chatten ligger i body sin venstre padding, så innholdsboksen til body er plassen vi har.
  const bs = getComputedStyle(document.body)
  const br = document.body.getBoundingClientRect()
  const areaL = br.left + parseFloat(bs.paddingLeft) + EDGE
  const areaR = Math.min(document.documentElement.clientWidth, br.right) - parseFloat(bs.paddingRight) - EDGE
  return { base, left: Math.max(0, start - areaL), right: Math.max(0, areaR - (start + base)) }
}

/** Bredde og venstremarg for ønsket bredde `w`: like mye ut til hver side så langt det er plass. */
export function place(w: number, r: Room) {
  const width = Math.max(Math.min(r.base, MIN), Math.min(r.base + r.left + r.right, w))
  const extra = width - r.base
  if (extra <= 0) return { width, left: -extra / 2 }
  return { width, left: -Math.min(r.left, Math.max(extra / 2, extra - r.right)) }
}

/**
 * Bredden som legger kanten du drar i (høyre for `dir` 1, venstre for -1) under musa, `x` i vinduet. `start` er der
 * forelderens innhold begynner. Er det ikke mer plass på den siden, vokser den videre mot den andre like mye som musa
 * flytter seg, så den ikke hopper til full bredde.
 */
export function widthAt(x: number, dir: number, start: number, r: Room, min: number, max: number) {
  const edgeOf = (w: number) => {
    const p = place(w, r)
    return dir === 1 ? start + p.left + p.width : -(start + p.left)
  }
  // Minste bredde der kanten når `target`. Kanten flytter seg aldri bakover når bredden øker.
  const reach = (target: number) => {
    let lo = min
    let hi = max
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2
      if (edgeOf(mid) < target) lo = mid
      else hi = mid
    }
    return hi
  }
  const target = dir === 1 ? x : -x
  const pinned = edgeOf(max)
  if (target <= pinned) return reach(target)
  return Math.min(max, reach(pinned) + target - pinned)
}

export function ResizablePlayer({ children, storageKey = 'ui:video-bredde', aspect = 16 / 9, label = 'Bredden på videoen', tools = true, chrome = 40 }: {
  children: ReactNode
  storageKey?: string
  /** Bredde delt på høyde, for «Passer skjermen». `null`: ukjent ennå. */
  aspect?: number | null
  label?: string
  /** «Normal størrelse» og «Kinomodus» under spilleren. */
  tools?: boolean
  /** Høyden i tillegg til innholdet (verktøylinjer), så «Passer skjermen» får med alt. */
  chrome?: number
}) {
  const hydrated = useHydrated()
  const [stored, setStored] = store.useStored<number>(storageKey, 0)
  const want = hydrated && stored > 0 ? stored : 0
  const [drag, setDrag] = useState<{ w: number; label?: string } | null>(null)
  const [room, setRoom] = useState<Room | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const drags = useRef({ grab: 0, start: 0, dir: 1, last: 0, bounds: null as Bounds | null, room: null as Room | null })

  // Plassen endrer seg med vinduet og når chatten åpnes eller lukkes.
  useLayoutEffect(() => {
    const el = stage.current
    if (!el?.parentElement) return
    const update = () => setRoom(measure(el))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el.parentElement)
    observer.observe(document.body)
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  const bounds = (r: Room): Bounds => {
    const max = r.base + r.left + r.right
    const min = Math.min(r.base, MIN)
    const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar-h')) || 56
    const fit = aspect ? (window.innerHeight - bar - EDGE - chrome) * aspect : 0
    const snaps = [{ w: r.base, label: 'Normal' }]
    if (max - r.base > 40) snaps.push({ w: max, label: 'Full bredde' })
    if (aspect && fit > min && fit < max && snaps.every((s) => Math.abs(s.w - fit) > 40)) snaps.push({ w: fit, label: 'Passer skjermen' })
    return { min, max, fit: Math.max(r.base, Math.min(max, fit)), snaps }
  }

  const fitTo = (w: number, b: Bounds) => {
    const c = Math.max(b.min, Math.min(b.max, w))
    const s = b.snaps.find((p) => Math.abs(p.w - c) <= SNAP)
    return s ? { w: s.w, label: s.label } : { w: c }
  }

  const save = (w: number, r: Room) => setStored(Math.abs(w - r.base) <= 1 ? 0 : Math.round(w))

  const onPointerDown = (dir: 1 | -1) => (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !stage.current) return
    const r = measure(stage.current)
    if (!r) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    const rect = stage.current.getBoundingClientRect()
    const edge = dir === 1 ? rect.right : rect.left
    drags.current = { grab: edge - e.clientX, start: rect.left - place(rect.width, r).left, dir, last: rect.width, bounds: bounds(r), room: r }
    setRoom(r)
    setDrag({ w: rect.width })
  }
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const { grab, start, dir, bounds: b, room: r } = drags.current
    if (!b || !r) return
    const next = fitTo(widthAt(e.clientX + grab, dir, start, r, b.min, b.max), b)
    drags.current.last = next.w
    setDrag(next)
  }
  const onPointerUp = () => {
    const { room: r, last, bounds: b } = drags.current
    if (!b || !r) return
    save(last, r)
    drags.current.bounds = null
    setDrag(null)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const r = stage.current && measure(stage.current)
    if (!r || !stage.current) return
    const b = bounds(r)
    const now = stage.current.getBoundingClientRect().width
    const step = e.shiftKey ? STEP * 4 : STEP
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowUp' ? now + step
      : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? now - step
      : e.key === 'Home' ? b.min
      : e.key === 'End' ? b.max
      : e.key === 'Enter' ? r.base
      : undefined
    if (next === undefined) return
    e.preventDefault()
    save(Math.max(b.min, Math.min(b.max, next)), r)
  }

  const cinema = () => {
    const r = stage.current && measure(stage.current)
    if (!r) return
    save(bounds(r).fit, r)
    // Rull så hele spilleren er synlig rett under menylinja.
    setTimeout(() => stage.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 340)
  }

  const live = drag?.w ?? want
  const at = live && room ? place(live, room) : null

  const grip = (dir: 1 | -1) => (
    <div
      className={`vp-grip vp-grip-${dir === 1 ? 'r' : 'l'}`}
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuetext={want ? `${want} piksler` : 'Normal'}
      tabIndex={0}
      title="Dra for å endre størrelsen. Dobbeltklikk for normal."
      onPointerDown={onPointerDown(dir)}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onDoubleClick={() => setStored(0)}
      onKeyDown={onKeyDown}
    >
      <i />
    </div>
  )

  return (
    <>
      <div
        ref={stage}
        className={`vp-stage${drag ? ' is-dragging' : ''}${at && at.width > (room?.base ?? 0) + 1 ? ' is-wide' : ''}`}
        style={at ? { width: at.width, marginLeft: at.left } : undefined}
      >
        {grip(-1)}
        {children}
        {grip(1)}
        {drag && (
          <span className="vp-size" aria-hidden="true">
            {Math.round(drag.w)}{aspect ? ` × ${Math.round(drag.w / aspect)}` : ' px'}
            {drag.label && <b>{drag.label}</b>}
          </span>
        )}
      </div>
      {tools && (
        <div className="vp-tools">
          {want ? (
            <button type="button" className="vp-tool" onClick={() => setStored(0)}>
              Normal størrelse
            </button>
          ) : (
            <>
              <span className="vp-hint">Dra i kantene for å velge størrelse</span>
              {aspect && (
                <button type="button" className="vp-tool" onClick={cinema}>
                  Kinomodus
                </button>
              )}
            </>
          )}
        </div>
      )}
    </>
  )
}
