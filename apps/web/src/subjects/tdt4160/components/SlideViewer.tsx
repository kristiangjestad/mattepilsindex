// Lysbildene fra en forelesning, tegnet med pdf.js i en rullbar visning. Sidene tegnes først når de rulles fram, og hver
// side har et tekstlag, så tekst kan markeres og få sidenotater (src/shared/sidenotes). pdf.js lastes bare i nettleseren.
import { useEffect, useRef, useState } from 'react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { pdfSrc, type Pdf } from '../data/pdfs'

type Doc = { doc: PDFDocumentProxy; ratio: number; TextLayer: typeof import('pdfjs-dist').TextLayer }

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

export function SlideViewer({ pdf, page = 1, onPage }: {
  pdf: Pdf
  /** Siden visningen starter på. */
  page?: number
  /** Siden som er mest synlig, når den endres. */
  onPage?: (page: number) => void
}) {
  const [state, setState] = useState<Doc | 'feil' | undefined>()
  const [width, setWidth] = useState(0)
  const [current, setCurrent] = useState(page)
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
    const observer = new ResizeObserver(() => setWidth(Math.round(el.clientWidth / 16) * 16))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const doc = typeof state === 'object' ? state : undefined

  // Hopp til startsiden når dokumentet er lastet.
  useEffect(() => {
    if (!doc || !width) return
    scroller.current?.querySelector<HTMLElement>(`[data-slide="${page}"]`)?.scrollIntoView({ block: 'start' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc, width > 0])

  // Siden som er mest synlig.
  useEffect(() => {
    const root = scroller.current
    if (!doc || !root) return
    const seen = new Map<number, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(Number((e.target as HTMLElement).dataset.slide), e.intersectionRatio)
        const best = [...seen].sort((a, b) => b[1] - a[1])[0]
        if (best && best[1] > 0) {
          setCurrent((prev) => {
            if (prev !== best[0]) onPageRef.current?.(best[0])
            return best[0]
          })
        }
      },
      { root, threshold: [0, 0.25, 0.5, 0.75, 1] },
    )
    root.querySelectorAll('[data-slide]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [doc])

  return (
    <div className="slide-viewer">
      <div className="slide-scroll" ref={scroller}>
        {state === undefined && <p className="muted" role="status">Henter lysbilder …</p>}
        {state === 'feil' && <p className="muted" role="status">Fant ikke lysbildene. <a href={pdf.url} target="_blank" rel="noopener noreferrer">Prøv å åpne PDF-en</a>.</p>}
        {doc && width > 0 && Array.from({ length: doc.doc.numPages }, (_, i) => (
          <SlidePage key={i + 1} d={doc} n={i + 1} width={width} root={scroller} />
        ))}
      </div>
      {doc && (
        <div className="slide-bar">
          <span>Side {current} av {doc.doc.numPages}</span>
          <span style={{ flex: 1 }} />
          <a href={pdf.url} target="_blank" rel="noopener noreferrer">Åpne PDF ↗</a>
        </div>
      )}
    </div>
  )
}

function SlidePage({ d, n, width, root }: { d: Doc; n: number; width: number; root: React.RefObject<HTMLDivElement | null> }) {
  const box = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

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
    })().catch(() => {})
    return () => {
      cancelled = true
      task?.cancel()
    }
  }, [visible, d, n, width])

  return <div className="slide-page" data-slide={n} ref={box} style={{ aspectRatio: `1 / ${d.ratio}` }} aria-label={`Side ${n}`} />
}
