// Transkripsjonen av ett opptak, med søk og tidspunkt som starter videoen der. Markdown: context.ts ('/transkripsjon/$id').
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { AskAI } from '#/subjects/tdt4160/components/AskAI'
import { Transcript } from '#/subjects/tdt4160/components/Transcript'
import { Win } from '#/subjects/tdt4160/components/ui'
import { chatbotPrompt, transcriptPageUrl, videoSearch } from '#/subjects/tdt4160/data/transcripts'
import { getPart, partTitle } from '#/subjects/tdt4160/lib/videos'

export const Route = createFileRoute('/tdt4160/transkripsjon/$id')({
  loader: ({ params }) => {
    const p = getPart(params.id)
    if (!p) throw notFound()
    return { title: partTitle(p) }
  },
  head: ({ loaderData }) => ({ meta: [{ title: `Transkripsjon: ${loaderData?.title ?? ''} · TDT4160` }] }),
  component: Page,
})

function Page() {
  const p = getPart(Route.useParams().id)
  if (!p) return null
  return (
    <Win
      title={`Transkripsjon: ${partTitle(p)}`}
      icon="notepad"
      as="h1"
      menu={
        <>
          <Link to="/tdt4160/transkripsjon">← Alle transkripsjoner</Link>
          <Link to="/tdt4160/video/$id" params={{ id: p.lecture.id }} search={videoSearch(p.part)}>
            Se opptaket
          </Link>
        </>
      }
    >
      <div className="row">
        <AskAI prompt={chatbotPrompt(transcriptPageUrl(p.id), partTitle(p))} label={partTitle(p)} />
        <span className="muted" style={{ fontSize: '0.8125rem' }}>Automatisk transkribert med Whisper. Sjekk faguttrykk og tall mot opptaket.</span>
      </div>
      <Transcript key={p.id} part={p} />
    </Win>
  )
}
