// Ett tema: notater, kontrollspørsmål, formler og eksamensoppgavene i temaet.
// Markdown-versjonen står i src/subjects/tdt4160/context.ts (samme sti).
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { Md } from '#/shared/components/Md'
import { Tex } from '#/shared/components/Tex'
import { useHydrated } from '#/shared/state/store'
import { Datapath } from '#/subjects/tdt4160/components/Datapath'
import { Pipeline } from '#/subjects/tdt4160/components/Pipeline'
import { QuestionItem } from '#/subjects/tdt4160/components/Question'
import { Multicycle } from '#/subjects/tdt4160/components/Multicycle'
import { Dot, Progress, Win } from '#/subjects/tdt4160/components/ui'
import { problemAnchor } from '#/subjects/tdt4160/data/exams'
import { momentsOfTopic, whereName } from '#/subjects/tdt4160/data/lectureGuide'
import { lectureOf } from '#/subjects/tdt4160/data/lectures'
import { clock } from '#/subjects/tdt4160/data/transcripts'
import { pdfOf } from '#/subjects/tdt4160/data/pdfs'
import { getTopic, topics } from '#/subjects/tdt4160/data/topics'
import { taskTypes } from '#/subjects/tdt4160/data/tasktypes'
import type { Topic } from '#/subjects/tdt4160/data/types'
import { problemsOfTopic, relevanceInfo, useOnlyScope } from '#/subjects/tdt4160/lib/exams'
import { questionKey, useLevels } from '#/subjects/tdt4160/lib/store'

/** Det interaktive diagrammet til temaet. Det står under teorien i full bredde, med en lenke fra notatene. */
const tools: Partial<Record<string, { title: string; name: string; chip: string; anchor: string; page: '/tdt4160/datasti' | '/tdt4160/flersykel' | '/tdt4160/samleband'; el: ReactNode }>> = {
  '3': { title: 'Datastien i P&H figur 4.21', name: 'datastien', chip: 'Datasti', anchor: 'datasti', page: '/tdt4160/datasti', el: <Datapath /> },
  '4': { title: 'Flersykelprosessoren fra kont 2026', name: 'flersykelprosessoren', chip: 'Flersykel', anchor: 'flersykel', page: '/tdt4160/flersykel', el: <Multicycle /> },
  '5': { title: 'Femstegs samlebånd', name: 'samlebåndet', chip: 'Samlebånd', anchor: 'samleband', page: '/tdt4160/samleband', el: <Pipeline /> },
}

export const Route = createFileRoute('/tdt4160/tema/$id')({
  loader: ({ params }) => {
    const topic = getTopic(params.id)
    if (!topic) throw notFound()
    return { title: `T${topic.id} ${topic.title}` }
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? 'Tema'} · TDT4160` }] }),
  component: Page,
})

function Page() {
  const topic = getTopic(Route.useParams().id)
  return topic ? <TopicPage key={topic.id} topic={topic} /> : null
}

function TopicPage({ topic }: { topic: Topic }) {
  const hydrated = useHydrated()
  const qLevels = useLevels('questions')
  const pLevels = useLevels('problems')
  const known = hydrated ? topic.questions.filter((q) => qLevels[questionKey(topic.id, q.id)] === 2).length : 0
  const [onlyScope] = useOnlyScope()
  const refs = problemsOfTopic(topic.id).filter((p) => !onlyScope || !p.problem.outOfScope)
  const types = taskTypes.filter((t) => t.topic === topic.id)
  const i = topics.indexOf(topic)
  const prev = topics[i - 1]
  const next = topics[i + 1]
  const tool = tools[topic.id]

  return (
    <>
      <Win title={`T${topic.id} ${topic.title}`} icon="folder" as="h1">
        <p className="lede">{topic.short}</p>
        <Progress done={known} total={topic.questions.length} label="Kontrollspørsmål du kan" />
        <nav className="chips" aria-label="Hopp til">
          <a href="#notater" className="chip">Notater</a>
          <a href="#sporsmal" className="chip">Spørsmål</a>
          {topic.formulas.length > 0 && <a href="#formler" className="chip">Formler</a>}
          <a href="#eksamensoppgaver" className="chip">Eksamensoppgaver</a>
          {tool && (
            <a href={`#${tool.anchor}`} className="chip">
              {tool.chip}
            </a>
          )}
        </nav>
        {types.length > 0 && (
          <div className="chips" aria-label="Oppgavetyper i temaet">
            {types.map((t) => (
              <Link key={t.id} to="/tdt4160" hash={`t-${t.id}`} className="chip">
                <span className="tier-badge" style={{ width: 18, height: 18, fontSize: '0.6875rem' }}>
                  {t.tier}
                </span>
                {t.title}
              </Link>
            ))}
          </div>
        )}
      </Win>

      <div className="cols">
        <div className="stack">
          <Win title="Notater" icon="notepad" id="notater" className="ux-anchor">
            <div className="sunken">
              <Md>{topic.notes}</Md>
            </div>
            {tool && (
              <p className="tool-callout">
                Prøv det selv: <a href={`#${tool.anchor}`}>{tool.name} nederst på siden</a> eller <Link to={tool.page}>på egen side</Link>.
              </p>
            )}
          </Win>
          <Win title={`Kontrollspørsmål (${topic.questions.length})`} icon="question" id="sporsmal" className="ux-anchor">
            <div className="sunken">
              {topic.questions.map((q, n) => (
                <QuestionItem key={q.id} topic={topic.id} q={q} n={n + 1} />
              ))}
            </div>
            <div className="row">
              <Link to="/tdt4160/ov" search={{ modus: 'flashkort', bunke: 'sporsmal', tema: topic.id }} className="btn">
                Øv som flashkort
              </Link>
            </div>
          </Win>
        </div>

        <div className="stack">
          {topic.formulas.length > 0 && (
            <Win title="Formler" icon="notepad" id="formler" className="ux-anchor">
              <div className="sunken stack" style={{ gap: 8 }}>
                {topic.formulas.map((f) => (
                  <div key={f.name} className="formula">
                    <span className="formula-name">{f.name}</span>
                    <Tex as="div">{`$$${f.tex}$$`}</Tex>
                  </div>
                ))}
              </div>
            </Win>
          )}
          <Win title="Eksamensoppgaver" icon="floppy" id="eksamensoppgaver" className="ux-anchor">
            {!refs.length && <p className="muted">Ingen ennå.</p>}
            {([1, 2, 3] as const).map((r) => {
              const list = refs.filter((p) => p.exam.relevance === r)
              if (!list.length) return null
              return (
                <div key={r} className="stack" style={{ gap: 4 }}>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 700 }}>{relevanceInfo[r].name}</span>
                  <div className="chips">
                    {list.map((p) => (
                      <Link key={p.key} to="/tdt4160/eksamen/$id" params={{ id: p.exam.id }} hash={problemAnchor(p.problem.id)} className={`chip ${r > 1 ? 'stale' : ''}`}>
                        <Dot level={hydrated ? pLevels[p.key] : undefined} />
                        {p.exam.id.toUpperCase()} {p.problem.id}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </Win>
          {topic.pitfalls.length > 0 && (
            <Win title="Fallgruver" icon="question">
              <ul className="traps">
                {topic.pitfalls.map((p) => (
                  <li key={p}>
                    <Tex>{p}</Tex>
                  </li>
                ))}
              </ul>
            </Win>
          )}
          <InLectures topic={topic} />
                    <Win title="Læringsutbytte" icon="star" menu={<Link to="/tdt4160/maal" hash={topic.goals[0]?.id.replace('.', '-')}>Gå gjennom punktene</Link>}>
            {topic.goals.map((g) => (
              <div key={g.id}>
                <strong>
                  {g.id} {g.title}
                </strong>
                <ul style={{ paddingLeft: '1.1rem', fontSize: '0.875rem' }}>
                  {g.items.map((it) => (
                    <li key={it}>
                      <Tex>{it}</Tex>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Win>
          <Win title="Kilder" icon="notepad">
            <dl style={{ margin: 0, fontSize: '0.875rem', display: 'grid', gap: 6 }}>
              <Source label="Pensum" items={topic.chapters} />
              <Lectures items={topic.lectures} />
              <Source label="Øvinger" items={topic.exercises} />
              <Source label="Oppgaver i boka" items={topic.bookProblems} />
            </dl>
          </Win>
        </div>
      </div>

      {tool && (
        <Win title={tool.title} icon="chip" id={tool.anchor} className="ux-anchor" menu={<Link to={tool.page}>Åpne på egen side</Link>}>
          {tool.el}
        </Win>
      )}

      <div className="prevnext">
        {prev ? (
          <Link to="/tdt4160/tema/$id" params={{ id: prev.id }} className="btn">
            ← T{prev.id} {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to="/tdt4160/tema/$id" params={{ id: next.id }} className="btn">
            T{next.id} {next.title} →
          </Link>
        )}
      </div>
    </>
  )
}

/** Stedene i opptakene der læringsmålene forklares, gruppert på mål. Et trykk starter opptaket der. */
function InLectures({ topic }: { topic: Topic }) {
  const moments = momentsOfTopic(topic.id)
  if (!moments.length) return null
  return (
    <Win title={`I forelesningene (${moments.length})`} icon="play" id="forelesningene" className="ux-anchor">
      {topic.goals.map((g) => {
        const ms = moments.filter((m) => m.goal === g.id)
        if (!ms.length) return null
        return (
          <div key={g.id} className="stack" style={{ gap: 4 }}>
            <strong style={{ fontSize: '0.875rem' }}>
              {g.id} {g.title}
            </strong>
            <ul className="lecture-moments">
              {ms.map((m) => (
                <li key={`${m.lecture.id}-${m.part}-${m.t}`}>
                  <Link to="/tdt4160/video/$id" params={{ id: m.lecture.id }} search={{ ...(m.part === 2 ? { time: 2 } : {}), t: m.t }}>
                    <span className="muted">
                      {whereName(m.lecture, m.part)} · {clock(m.t)}
                    </span>{' '}
                    {m.what}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </Win>
  )
}

/** Forelesningene i temaet, med lenke til opptaket der det finnes. */
function Lectures({ items }: { items: string[] }) {
  if (!items.length) return null
  return (
    <div>
      <dt style={{ fontWeight: 700 }}>Forelesninger</dt>
      <dd style={{ margin: 0 }}>
        {items.map((s, i) => {
          const l = lectureOf(s)
          return (
            <span key={s}>
              {i > 0 && ', '}
              {l ? (
                <Link to="/tdt4160/video/$id" params={{ id: l.id }} title="Se opptaket">
                  {s}
                </Link>
              ) : (
                s
              )}
              {l && pdfOf(l) && (
                <>
                  {' '}
                  (<Link to="/tdt4160/pdf" search={{ f: l.id }} title="Lysbildene fra forelesningen">lysbilder</Link>)
                </>
              )}
            </span>
          )
        })}
      </dd>
    </div>
  )
}

function Source({ label, items }: { label: string; items: string[] }) {
  if (!items.length) return null
  return (
    <div>
      <dt style={{ fontWeight: 700 }}>{label}</dt>
      <dd style={{ margin: 0 }}>{items.join(', ')}</dd>
    </div>
  )
}
