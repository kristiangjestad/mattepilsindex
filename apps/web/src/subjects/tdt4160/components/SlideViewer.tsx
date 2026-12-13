// Lysbildene fra en forelesning, tegnet med pdf.js i en rullbar visning. Sidene tegnes først når de rulles fram, og hver
// side har et tekstlag, så tekst kan markeres og få sidenotater (src/shared/sidenotes). pdf.js lastes bare i nettleseren.
// Zoom ut gir flere sider per rad. Zoomen huskes (ui:lysbilder-zoom). Ordene i `highlight` merkes på sidene.
// Bredden velges med håndtakene på sidene, som for videospilleren (ui:lysbilder-bredde).
import { useEffect, useRef, useState } from 'react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { useHydrated } from '#/shared/state/store'
import { pdfSrc, type Pdf } from '../data/pdfs'
import { searchTerms } from '../lib/slideSearch'
import { store } from '../lib/store'
import { ResizablePlayer } from './ResizablePlayer'

type Doc = { doc: PDFDocumentProxy; ratio: number; TextLayer: typeof import('pdfjs-dist').TextLayer }

const ZOOMS = [0.25, 0.33, 0.5, 0.75, 1, 1.25, 1.5]
const GAP = 8
const PAD = 8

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

export function SlideViewer({ pdf, page = 1, onPage, highlight }: {
  pdf: Pdf
  /** Siden visningen starter på. Endres den, hopper visningen dit. */
  page?: number
  /** Siden som er mest synlig, når den endres. */
  onPage?: (page: number) => void
  /** Søket: ordene merkes på sidene. */
  highlight?: string
}) {
  const hydrated = useHydrated()
  const [state, setState] = useState<Doc | 'feil' | undefined>()
  const [available, setAvailable] = useState(0)
  const [storedZoom, setZoom] = store.useStored<number>('ui:lysbilder-zoom', 1)
  const zoom = hydrated && ZOOMS.includes(storedZoom) ? storedZoom : 1
  const [current, setCurrent] = useState(page)
  const currentRef = useRef(page)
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

  // Sidene tegnes på nytt i ny bredde når visningen endrer størrelse.
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const observer = new ResizeObserver(() => setAvailable(Math.round((el.clientWidth - 2 * PAD) / 16) * 16))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const doc = typeof state === 'object' ? state : undefined
  const width = available > 0 ? pageWidth(available, zoom) : 0

  const jump = (n: number) => scroller.current?.querySelector<HTMLElement>(`[data-slide="${n}"]`)?.scrollIntoView({ block: 'start' })

  // Hopp til startsiden når dokumentet er lastet, og når `page` endres utenfra (et søketreff).
  useEffect(() => {
    if (!doc || !width) return
    jump(page)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc, width > 0])
  useEffect(() => {
    if (doc && width && page !== currentRef.current) jump(page)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])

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
  }, [doc, width])

  // Zoom endrer størrelsen, så hold siden du er på i bildet.
  const changeZoom = (z: number) => {
    const at = currentRef.current
    setZoom(z)
    requestAnimationFrame(() => jump(at))
  }
  const i = ZOOMS.indexOf(zoom)

  return (
    <ResizablePlayer storageKey="ui:lysbilder-bredde" aspect={null} label="Bredden på lysbildene">
      <div className="slide-viewer">
        <div className="slide-scroll" ref={scroller} style={{ padding: PAD, gap: GAP }}>
          {state === undefined && <p className="muted" role="status">Henter lysbilder …</p>}
          {state === 'feil' && <p className="muted" role="status">Fant ikke lysbildene. <a href={pdf.url} target="_blank" rel="noopener noreferrer">Prøv å åpne PDF-en</a>.</p>}
          {doc && width > 0 && Array.from({ length: doc.doc.numPages }, (_, i) => (
            <SlidePage key={i + 1} d={doc} n={i + 1} width={width} root={scroller} highlight={highlight} />
          ))}
        </div>
        {doc && (
          <div className="slide-bar">
            <span>Side {current} av {doc.doc.numPages}</span>
            <span className="slide-zoom" role="group" aria-label="Zoom">
              <button type="button" onClick={() => changeZoom(ZOOMS[i - 1])} disabled={i <= 0} aria-label="Zoom ut" title="Zoom ut">−</button>
              <button type="button" onClick={() => changeZoom(1)} title="Tilbake til 100 %">{Math.round(zoom * 100)} %</button>
              <button type="button" onClick={() => changeZoom(ZOOMS[i + 1])} disabled={i >= ZOOMS.length - 1} aria-label="Zoom inn" title="Zoom inn">+</button>
            </span>
            <span style={{ flex: 1 }} />
            <a href={pdf.url} target="_blank" rel="noopener noreferrer">Åpne PDF ↗</a>
          </div>
        )}
      </div>
    </ResizablePlayer>
  )
}

function SlidePage({ d, n, width, root, highlight }: { d: Doc; n: number; width: number; root: React.RefObject<HTMLDivElement | null>; highlight?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [rendered, setRendered] = useState(0)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { root: root.current, rootMargin: '100% 0px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [root])

  useEffect(() => {
    const el = box.current
    if (!visible || !el) return
    let cancelled = false
    let task: { cancel: () => void } | undefined
    void (async () => {
      const page = await d.doc.getPage(n)
      if (cancelled) return
      const scale = width / page.getViewport({ scale: 1 }).width
      const viewport = page.getViewport({ scale })
      const dpr = window.devicePixelRatio || 1
      const canvas = document.createElement('canvas')
      canvas.width = Math.floor(viewport.width * dpr)
      canvas.height = Math.floor(viewport.height * dpr)
      const text = document.createElement('div')
      text.className = 'textLayer'
      text.style.setProperty('--total-scale-factor', String(scale))
      const render = page.render({ canvas, viewport, transform: dpr === 1 ? undefined : [dpr, 0, 0, dpr, 0, 0] })
      task = render
      await render.promise
      if (cancelled) return
      el.replaceChildren(canvas, text)
      await new d.TextLayer({ textContentSource: page.streamTextContent(), container: text, viewport }).render()
      if (!cancelled) setRendered((r) => r + 1)
    })().catch(() => {})
    return () => {
      cancelled = true
      task?.cancel()
    }
  }, [visible, d, n, width])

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
