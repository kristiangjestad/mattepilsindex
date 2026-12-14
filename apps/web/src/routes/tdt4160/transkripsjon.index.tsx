// Alle transkripsjonene, gruppert som videoene, og lenken man gir sin egen chatbot (transkripsjon.md lister alle opptakene
// som markdown). Markdown: context.ts ('/transkripsjon').
import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { AskAI } from '#/subjects/tdt4160/components/AskAI'
import { Win } from '#/subjects/tdt4160/components/ui'
import { examTipsByPart, whereName } from '#/subjects/tdt4160/data/lectureGuide'
import { groupOf, lectureKinds, lectures, partName } from '#/subjects/tdt4160/data/lectures'
import { chatbotPrompt, clock, transcriptIndexUrl, videoSearch } from '#/subjects/tdt4160/data/transcripts'
import { parts } from '#/subjects/tdt4160/lib/videos'

export const Route = createFileRoute('/tdt4160/transkripsjon/')({
  head: () => ({ meta: [{ title: 'Transkripsjoner · TDT4160' }] }),
  component: Transcripts,
})

function Transcripts() {
  const [copied, setCopied] = useState(false)
  const copy = () =>
    navigator.clipboard?.writeText(transcriptIndexUrl).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  return (
    <Win title="Transkripsjoner" icon="notepad" as="h1" status={['Automatisk transkribert med Whisper. Sjekk faguttrykk og tall mot opptaket.']}>
      <p className="muted" style={{ margin: 0 }}>
        Alt som blir sagt i forelesningene, som tekst med tidspunkt. Et tidspunkt starter opptaket der. Publisert med tillatelse fra foreleseren.
      </p>
      <a href="#eksamen" style={{ fontSize: '0.875rem' }}>
        Alt foreleseren sier om eksamen ({examTipsByPart.reduce((n, p) => n + p.tips.length, 0)}) ↓
      </a>
      <div className="transcript-bot stack" style={{ gap: 8 }}>
        <strong>Spør din egen chatbot</strong>
        <p style={{ margin: 0 }}>Gi Claude, ChatGPT eller en annen chatbot denne lenken. Den lister alle opptakene, og chatboten kan lese transkripsjonene den trenger for å svare.</p>
        <div className="row">
          <code className="transcript-url">{transcriptIndexUrl}</code>
          <button type="button" className="btn btn-sm" onClick={copy}>
            {copied ? 'Kopiert ✓' : 'Kopier lenken'}
          </button>
          <AskAI prompt={chatbotPrompt(transcriptIndexUrl, 'forelesningene')} label="forelesningene" />
        </div>
      </div>
      {lectureKinds.map((g) => (
        <section key={g.kind} className="stack" style={{ gap: 6 }}>
          <h2 style={{ margin: 0, fontSize: '1rem' }}>{g.name}</h2>
          <ul className="transcript-list">
            {lectures
              .filter((l) => groupOf(l) === g.kind)
              .map((l) => (
                <li key={l.id}>
                  <span>{l.kind === 'gjest' ? l.title : `${l.code} ${l.title}`}</span>
                  {parts
                    .filter((p) => p.lecture === l)
                    .map((p) => (
                      <Link key={p.id} to="/tdt4160/transkripsjon/$id" params={{ id: p.id }} className="chip">
                        {partName(l, p.part) || 'Tekst'}
                      </Link>
                    ))}
                </li>
              ))}
          </ul>
        </section>
      ))}
      <ExamTips />
    </Win>
  )
}

/** Alt foreleseren sier om eksamen i opptakene, samlet. Et tidspunkt starter opptaket der. */
function ExamTips() {
  const total = examTipsByPart.reduce((n, p) => n + p.tips.length, 0)
  return (
    <section className="stack" style={{ gap: 8 }} id="eksamen">
      <h2 style={{ margin: 0, fontSize: '1rem' }}>Om eksamen ({total})</h2>
      <p className="muted" style={{ margin: 0, fontSize: '0.875rem' }}>
        Det foreleseren sier om eksamen i opptakene, med egne ord: hva som kommer, hva som er viktig og typiske feil.
      </p>
      {examTipsByPart.map((p) => (
        <div key={p.key} className="stack" style={{ gap: 4 }}>
          <strong style={{ fontSize: '0.875rem' }}>
            {whereName(p.lecture, p.part)} · {p.lecture.title}
          </strong>
          <ul className="exam-tips">
            {p.tips.map((e) => (
              <li key={`${e.t}-${e.text}`}>
                <Link to="/tdt4160/video/$id" params={{ id: p.lecture.id }} search={videoSearch(p.part, e.t)} className="transcript-time" title="Spill av herfra">
                  {clock(e.t)}
                </Link>
                <span>{e.text}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
