import { createFileRoute, Link } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { useEffect, useState } from 'react'
import { Win } from '#/subjects/tdt4160/components/ui'
import { pdfs } from '#/subjects/tdt4160/data/pdfs'

export const Route = createFileRoute('/tdt4160/pdf')({
  head: () => ({ meta: [{ title: 'PDF-er · TDT4160' }] }),
  component: Slides,
})

// R2 ligger på et annet domene. Sjekk om fila er lagt ut før vi åpner nettleserens PDF-leser.
const available = createServerFn({ method: 'GET' })
  .validator((id: string) => id)
  .handler(async ({ data }) => {
    const pdf = pdfs.find((p) => p.id === data)
    if (!pdf) return false
    const response = await fetch(pdf.url, { method: 'HEAD', signal: AbortSignal.timeout(4000) })
    return response.status !== 404
  })

function Slides() {
  return (
    <main>
      <Win as="h1" icon="cards" title="Forelesnings-PDF-er · Høst 2026" bodyClass="slides">
        {pdfs.map((pdf) => <LectureSlides key={pdf.id} pdf={pdf} />)}
      </Win>
    </main>
  )
}

type Pdf = (typeof pdfs)[number]

function LectureSlides({ pdf }: { pdf: Pdf }) {
  const [open, setOpen] = useState(false)
  return (
    <details onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary><strong>{pdf.code}</strong> {pdf.title}</summary>
      {open && <Reader pdf={pdf} />}
    </details>
  )
}

function Reader({ pdf }: { pdf: Pdf }) {
  const [ready, setReady] = useState<boolean>()
  useEffect(() => {
    available({ data: pdf.id }).then(setReady, () => setReady(true))
  }, [pdf.id])

  return (
    <>
      <div className="slide-tools">
        {ready === undefined && <span role="status">Henter lysbilder …</span>}
        {ready === false && <span role="status">PDF-en er ikke tilgjengelig ennå.</span>}
        {ready && <a href={pdf.url} target="_blank" rel="noopener noreferrer">Åpne PDF i ny fane ↗</a>}
        <Link to="/tdt4160/video/$id" params={{ id: pdf.id }}>Se opptak</Link>
      </div>
      {ready && <iframe title={pdf.title} src={`${pdf.url}#view=FitH`} />}
    </>
  )
}
