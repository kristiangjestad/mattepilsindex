// Lysbildene fra en forelesning, tegnet med pdf.js i en rullbar visning. Sidene tegnes først når de rulles fram, og hver
// side har et tekstlag, så tekst kan markeres og få sidenotater (src/shared/sidenotes). pdf.js lastes bare i nettleseren.
// Zoom ut gir flere sider per rad. Zoomen huskes (ui:lysbilder-zoom). Ordene i `highlight` merkes på sidene.
// Bredden velges med håndtakene på sidene, som for videospilleren, og høyden følger: ved full størrelse fyller én side
// visningen, så langt skjermen rekker. Mens bredden endres, strekkes sidene, og de tegnes på nytt når den står stille.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { useHydrated } from '#/shared/state/store'
import { pdfSrc, type Pdf } from '../data/pdfs'
import { searchTerms } from '../lib/slideSearch'
import { store } from '../lib/store'
import { ResizablePlayer } from './ResizablePlayer'

type Doc = { doc: PDFDocumentProxy; ratio: number; TextLayer: typeof import('pdfjs-dist').TextLayer }

// Større enn 100 % får du med håndtakene (bredden), så zoom går bare ut.
const ZOOMS = [0.25, 0.33, 0.5, 0.75, 1]
const GAP = 8
const PAD = 8
/** Ventetid før sidene tegnes på nytt i ny bredde. */
const SETTLE = 200
/** Høyden på linja under sidene og luft rundt, for å regne ut hvor høy visningen kan bli. */
const CHROME = 64

/** Laster PDF-en. `cleanup` lukker den (og avbryter lastingen) når visningen forsvinner. */
async function load(id: string, cleanup: (destroy: () => void) => void): Promise<Doc> {
  const [pdfjs, worker] = await Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')])
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default
  const task = pdfjs.getDocument({ url: pdfSrc(id) })
  cleanup(() => void task.destroy())
  const doc = await task.promise
  const first = (await doc.getPage(1)).getViewport({ scale: 1 })
  return { doc, ratio: first.height / first.width, TextLayer: pdfjs.TextLayer }
}

/** Bredden på én side: zoom ut gir flere sider per rad (0,5 → 2, 0,33 → 3, 0,25 → 4). */
export function pageWidth(available: number, zoom: number) {
  const cols = Math.max(1, Math.floor(1 / zoom + 0.01))
  return Math.floor(Math.min(available * zoom, (available - GAP * (cols - 1)) / cols))
}

export function SlideViewer({ pdf, page = 1, onPage, highlight, widthKey = 'ui:lysbilder-bredde' }: {
  pdf: Pdf
  /** Siden visningen starter på. Endres den, hopper visningen dit. */
  page?: number
  /** Siden som er mest synlig, når den endres. */
  onPage?: (page: number) => void
  /** Søket: ordene merkes på sidene. */
  highlight?: string
  /** Der bredden lagres. Hvert sted visningen står, har sin egen, siden den vanlige bredden er ulik. */
  widthKey?: string
}) {
  const hydrated = useHydrated()
  const [state, setState] = useState<Doc | 'feil' | undefined>()
  const [available, setAvailable] = useState(0)
  const [cap, setCap] = useState(0)
  const [storedZoom, setZoom] = store.useStored<number>('ui:lysbilder-zoom', 1)
  const zoom = hydrated && ZOOMS.includes(storedZoom) ? storedZoom : 1
  const [storedWidth, setStoredWidth] = store.useStored<number>(widthKey, 0)
  const [current, setCurrent] = useState(page)
  const currentRef = useRef(page)
  /** Hvor i visningen du er: siden øverst og hvor langt ned i den. Holdes fast når bredden endres. */
  const anchor = useRef({ n: page, frac: 0 })
  const scroller = useRef<HTMLDivElement>(null)
  const onPageRef = useRef(onPage)
  onPageRef.current = onPage

  useEffect(() => {
    let destroy: (() => void) | undefined
    let gone = false
    setState(undefined)
    load(pdf.id, (d) => {
      destroy = d
      if (gone) d()
    }).then(
      (d) => !gone && setState(d),
      () => !gone && setState('feil'),
    )
    return () => {
      gone = true
      destroy?.()
    }
  }, [pdf.id])

  // Bredden følger visningen, og høyden kan bli så stor som vinduet under menylinja.
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const measure = () => {
      setAvailable(Math.floor(el.clientWidth - 2 * PAD))
      const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar-h')) || 56
      setCap(Math.max(240, window.innerHeight - bar - CHROME))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const doc = typeof state === 'object' ? state : undefined
  const width = available > 0 ? pageWidth(available, zoom) : 0
  const renderWidth = useSettled(width)

  /** Toppen av side `n` målt i visningens rulleflate. */
  const topOf = (n: number) => {
    const root = scroller.current
    const el = root?.querySelector<HTMLElement>(`[data-slide="${n}"]`)
    if (!root || !el) return undefined
    return { root, el, top: el.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - PAD }
  }
  // Ruller bare visningen, ikke resten av siden.
  const scrollTo = (n: number, frac = 0) => {
    const at = topOf(n)
    if (!at) return
    at.root.scrollTop = at.top + frac * at.el.offsetHeight
    anchor.current = { n, frac }
  }
  const onScroll = () => {
    const root = scroller.current
    if (!root) return
    const top = root.getBoundingClientRect().top + PAD
    for (const el of root.querySelectorAll<HTMLElement>('[data-slide]')) {
      const r = el.getBoundingClientRect()
      if (r.bottom > top) {
        anchor.current = { n: Number(el.dataset.slide), frac: Math.max(0, (top - r.top) / r.height) }
        return
      }
    }
  }

  // Hopp til startsiden når dokumentet er lastet, og når `page` endres utenfra (et søketreff).
  useLayoutEffect(() => {
    if (doc && width) scrollTo(page)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc, width > 0])
  useEffect(() => {
    if (doc && width && page !== currentRef.current) scrollTo(page)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])
  // Ny bredde (håndtakene eller zoom) gir nye høyder: bli stående der du var.
  useLayoutEffect(() => {
    if (doc && width) scrollTo(anchor.current.n, anchor.current.frac)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width])

  // Siden som er mest synlig.
  useEffect(() => {
    const root = scroller.current
    if (!doc || !root || !width) return
    const seen = new Map<number, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(Number((e.target as HTMLElement).dataset.slide), e.intersectionRatio)
        const best = [...seen].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]
        if (best && best[1] > 0 && best[0] !== currentRef.current) {
          currentRef.current = best[0]
          setCurrent(best[0])
          onPageRef.current?.(best[0])
        }
      },
      { root, threshold: [0, 0.25, 0.5, 0.75, 1] },
    )
    root.querySelectorAll('[data-slide]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc, width > 0])

  const i = ZOOMS.indexOf(zoom)
  // Én side i full størrelse fyller visningen. Zoomet ut er det flere rader, så da får den all høyden den kan.
  const height = doc && width && cap ? (zoom >= 1 ? Math.min(cap, Math.ceil(width * doc.ratio) + 2 * PAD) : cap) : undefined

  return (
    <ResizablePlayer storageKey={widthKey} aspect={doc ? 1 / doc.ratio : null} label="Bredden på lysbildene" tools={false} chrome={CHROME}>
      <div className="slide-viewer">
        <div className="slide-scroll" ref={scroller} onScroll={onScroll} style={{ padding: PAD, gap: GAP, height }}>
          {state === undefined && <p className="muted" role="status">Henter lysbilder …</p>}
          {state === 'feil' && <p className="muted" role="status">Fant ikke lysbildene. <a href={pdf.url} target="_blank" rel="noopener noreferrer">Prøv å åpne PDF-en</a>.</p>}
          {doc && width > 0 && Array.from({ length: doc.doc.numPages }, (_, i) => (
            <SlidePage key={i + 1} d={doc} n={i + 1} width={width} renderWidth={renderWidth} root={scroller} highlight={highlight} />
          ))}
        </div>
        {doc && (
          <div className="slide-bar">
            <span>Side {current} av {doc.doc.numPages}</span>
            <span className="slide-zoom" role="group" aria-label="Zoom">
              <button type="button" onClick={() => setZoom(ZOOMS[i - 1])} disabled={i <= 0} aria-label="Zoom ut" title="Zoom ut">−</button>
              <button type="button" onClick={() => setZoom(1)} title="Tilbake til 100 %">{Math.round(zoom * 100)} %</button>
              <button type="button" onClick={() => setZoom(ZOOMS[i + 1])} disabled={i >= ZOOMS.length - 1} aria-label="Zoom inn" title="Zoom inn">+</button>
            </span>
            {hydrated && storedWidth > 0 ? (
              <button type="button" className="vp-tool" onClick={() => setStoredWidth(0)}>Normal bredde</button>
            ) : (
              <span className="vp-hint">Dra i kantene for å endre bredden</span>
            )}
            <span style={{ flex: 1 }} />
            <a href={pdf.url} target="_blank" rel="noopener noreferrer">Åpne PDF ↗</a>
          </div>
        )}
      </div>
    </ResizablePlayer>
  )
}

/** `value`, men først når den har stått stille en stund. Første verdi kommer med en gang. */
function useSettled(value: number) {
  const [settled, setSettled] = useState(value)
  useEffect(() => {
    if (!settled) return setSettled(value)
    const t = setTimeout(() => setSettled(value), SETTLE)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])
  return settled
}

function SlidePage({ d, n, width, renderWidth, root, highlight }: {
  d: Doc
  n: number
  /** Bredden på siden nå. */
  width: number
  /** Bredden siden tegnes i. Henger etter `width` mens den endres, og bildet strekkes så lenge. */
  renderWidth: number
  root: React.RefObject<HTMLDivElement | null>
  highlight?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [rendered, setRendered] = useState(0)
  /** Bredden siden sist ble tegnet i, og sidens egen bredde ved skala 1. */
  const drawn = useRef({ width: 0, base: 0 })

  // Bare sidene nær det du ser, tegnes (og tegnes på nytt i ny bredde). De andre tegnes når du ruller dit.
  useEffect(() => {
    const el = box.current
    if (!el) return
    const observer = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { root: root.current, rootMargin: '100% 0px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [root])

  useEffect(() => {
    const el = box.current
    if (!near || !el || !renderWidth || drawn.current.width === renderWidth) return
    let cancelled = false
    let task: { cancel: () => void } | undefined
    void (async () => {
      const page = await d.doc.getPage(n)
      if (cancelled) return
      const base = page.getViewport({ scale: 1 }).width
      const scale = renderWidth / base
      const viewport = page.getViewport({ scale })
      const dpr = window.devicePixelRatio || 1
      const canvas = document.createElement('canvas')
      canvas.width = Math.floor(viewport.width * dpr)
      canvas.height = Math.floor(viewport.height * dpr)
      const render = page.render({ canvas, viewport, transform: dpr === 1 ? undefined : [dpr, 0, 0, dpr, 0, 0] })
      task = render
      await render.promise
      if (cancelled) return
      const text = document.createElement('div')
      text.className = 'textLayer'
      await new d.TextLayer({ textContentSource: page.streamTextContent(), container: text, viewport }).render()
      if (cancelled) return
      // Byttes først når den nye er ferdig, så siden aldri står tom.
      text.style.setProperty('--total-scale-factor', String((el.clientWidth || renderWidth) / base))
      el.replaceChildren(canvas, text)
      drawn.current = { width: renderWidth, base }
      setRendered((r) => r + 1)
    })().catch(() => {})
    return () => {
      cancelled = true
      task?.cancel()
    }
  }, [near, d, n, renderWidth])

  // Tekstlaget følger bredden med en gang, så markering og notater treffer også mens bildet er strukket.
  useEffect(() => {
    const { base } = drawn.current
    if (base) box.current?.querySelector<HTMLElement>('.textLayer')?.style.setProperty('--total-scale-factor', String(width / base))
  }, [width, rendered])

  // Merk tekstbitene med søkeordene.
  useEffect(() => {
    const terms = searchTerms(highlight ?? '')
    box.current?.querySelectorAll<HTMLElement>('.textLayer span').forEach((s) => {
      const t = s.textContent?.toLowerCase() ?? ''
      s.classList.toggle('slide-hit', terms.some((term) => t.includes(term)))
    })
  }, [highlight, rendered])

  return <div className="slide-page" data-slide={n} ref={box} style={{ width, aspectRatio: `1 / ${d.ratio}` }} aria-label={`Side ${n}`} />
}
