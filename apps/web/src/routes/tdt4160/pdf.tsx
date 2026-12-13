// Forelesnings-PDF-ene, gruppert som på videosiden, med søk i lysbildene ved siden av. ?f=f4 åpner F4, ?s=12 starter på
// side 12, og ?q=cache søker og merker ordet. Lysbildene vises med pdf.js (components/SlideViewer.tsx), så tekst kan
// markeres og få sidenotater.
import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'
import { SlideSearch } from '#/subjects/tdt4160/components/SlideSearch'
import { SlideViewer } from '#/subjects/tdt4160/components/SlideViewer'
import { Win } from '#/subjects/tdt4160/components/ui'
import { groupOf, lectureKinds } from '#/subjects/tdt4160/data/lectures'
import { pdfSemester, pdfs, type Pdf } from '#/subjects/tdt4160/data/pdfs'

type Search = { f?: string; s?: number; q?: string }

export const Route = createFileRoute('/tdt4160/pdf')({
  validateSearch: (s: Record<string, unknown>): Search => {
    const page = Number(s.s)
    return {
      ...(typeof s.f === 'string' && pdfs.some((p) => p.id === s.f) ? { f: s.f } : {}),
      ...(Number.isInteger(page) && page > 1 ? { s: page } : {}),
      ...(typeof s.q === 'string' && s.q.trim() ? { q: s.q.slice(0, 100) } : {}),
    }
  },
  head: () => ({ meta: [{ title: 'PDF-er · TDT4160' }] }),
  component: Slides,
})

function Slides() {
  const navigate = Route.useNavigate()
  const q = Route.useSearch({ select: (s) => s.q ?? '' })
  const groups = lectureKinds.map((k) => ({ ...k, items: pdfs.filter((p) => groupOf(p) === k.kind) })).filter((g) => g.items.length)
  return (
    <main className="pdf-layout">
      <div className="stack">
        {groups.map((g, i) => (
          <Win key={g.kind} as={i === 0 ? 'h1' : 'h2'} icon="cards" title={i === 0 ? `${g.name} · ${pdfSemester}` : g.name} status={[`${g.items.length} PDF-er`]} bodyClass="slides">
            {g.items.map((pdf) => <LectureSlides key={pdf.id} pdf={pdf} />)}
          </Win>
        ))}
      </div>
      <aside className="pdf-search-col">
        <Win as="h2" icon="question" title="Søk i lysbildene">
          <SlideSearch query={q} onQuery={(next) => void navigate({ search: (prev) => ({ ...prev, q: next.trim() ? next : undefined }), replace: true, resetScroll: false })} />
        </Win>
      </aside>
    </main>
  )
}

function LectureSlides({ pdf }: { pdf: Pdf }) {
  const navigate = Route.useNavigate()
  const { f, s, q } = Route.useSearch()
  const open = f === pdf.id
  const box = useRef<HTMLDetailsElement>(null)

  // Åpnes den fra søket, rulles den fram.
  useEffect(() => {
    if (open) box.current?.querySelector('summary')?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [open])

  return (
    <details
      ref={box}
      // Notater på lysbildene hører til forelesningen, samme sted som notatene fra videosiden.
      data-note-page={`/video/${pdf.id}`}
      open={open}
      onToggle={(e) => {
        const now = e.currentTarget.open
        if (now !== open) void navigate({ search: now ? { f: pdf.id, q } : { q }, replace: true, resetScroll: false })
      }}
    >
      <summary><strong>{pdf.code}</strong> {pdf.title}</summary>
      {open && (
        <>
          <div className="slide-tools">
            <Link to="/tdt4160/video/$id" params={{ id: pdf.id }}>Se opptaket med lysbildene under</Link>
          </div>
          <SlideViewer
            pdf={pdf}
            page={s}
            highlight={q}
            onPage={(page) => void navigate({ search: { f: pdf.id, ...(page > 1 ? { s: page } : {}), q }, replace: true, resetScroll: false })}
          />
        </>
      )}
    </details>
  )
}
