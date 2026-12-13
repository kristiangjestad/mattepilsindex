// Forelesnings-PDF-ene, gruppert som på videosiden. ?f=f4 åpner F4, og ?s=12 starter på side 12. Lysbildene vises med
// pdf.js (components/SlideViewer.tsx), så tekst kan markeres og få sidenotater.
import { createFileRoute, Link } from '@tanstack/react-router'
import { SlideViewer } from '#/subjects/tdt4160/components/SlideViewer'
import { Win } from '#/subjects/tdt4160/components/ui'
import { groupOf, lectureKinds } from '#/subjects/tdt4160/data/lectures'
import { pdfSemester, pdfs, type Pdf } from '#/subjects/tdt4160/data/pdfs'

export const Route = createFileRoute('/tdt4160/pdf')({
  validateSearch: (s: Record<string, unknown>): { f?: string; s?: number } => {
    const page = Number(s.s)
    return {
      ...(typeof s.f === 'string' && pdfs.some((p) => p.id === s.f) ? { f: s.f } : {}),
      ...(Number.isInteger(page) && page > 1 ? { s: page } : {}),
    }
  },
  head: () => ({ meta: [{ title: 'PDF-er · TDT4160' }] }),
  component: Slides,
})

function Slides() {
  const groups = lectureKinds.map((k) => ({ ...k, items: pdfs.filter((p) => groupOf(p) === k.kind) })).filter((g) => g.items.length)
  return (
    <main className="stack">
      {groups.map((g, i) => (
        <Win key={g.kind} as={i === 0 ? 'h1' : 'h2'} icon="cards" title={i === 0 ? `${g.name} · ${pdfSemester}` : g.name} status={[`${g.items.length} PDF-er`]} bodyClass="slides">
          {g.items.map((pdf) => <LectureSlides key={pdf.id} pdf={pdf} />)}
        </Win>
      ))}
    </main>
  )
}

function LectureSlides({ pdf }: { pdf: Pdf }) {
  const navigate = Route.useNavigate()
  const { f, s } = Route.useSearch()
  const open = f === pdf.id
  return (
    <details
      // Notater på lysbildene hører til forelesningen, samme sted som notatene fra videosiden.
      data-note-page={`/video/${pdf.id}`}
      open={open}
      onToggle={(e) => {
        const now = e.currentTarget.open
        if (now !== open) void navigate({ search: now ? { f: pdf.id } : {}, replace: true, resetScroll: false })
      }}
    >
      <summary><strong>{pdf.code}</strong> {pdf.title}</summary>
      {open && (
        <>
          <div className="slide-tools">
            <Link to="/tdt4160/video/$id" params={{ id: pdf.id }}>Se opptaket med lysbildene ved siden av</Link>
          </div>
          <SlideViewer
            pdf={pdf}
            page={s}
            onPage={(page) => void navigate({ search: { f: pdf.id, ...(page > 1 ? { s: page } : {}) }, replace: true, resetScroll: false })}
          />
        </>
      )}
    </details>
  )
}
