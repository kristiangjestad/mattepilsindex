// Én eksamen med alle oppgavene, figurene fra PDF-en (og som tekst) og fasit. Markdown-versjonen står i src/subjects/tdt4160/context.ts (samme sti).
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { Md } from '#/shared/components/Md'
import { useHydrated } from '#/shared/state/store'
import { ExamClock, duration, useExamTimer } from '#/subjects/tdt4160/components/ExamTimer'
import { ProblemCard, SectionAssumptions, SectionContext } from '#/subjects/tdt4160/components/Problem'
import { Progress, Win } from '#/subjects/tdt4160/components/ui'
import { examPoints, exams, getExam, problemAnchor, sectionPoints } from '#/subjects/tdt4160/data/exams'
import type { Exam } from '#/subjects/tdt4160/data/types'
import { usePageAnchor } from '#/subjects/tdt4160/lib/anchor'
import { relevanceInfo, scopeOf, useOnlyScope } from '#/subjects/tdt4160/lib/exams'
import { handInMd } from '#/subjects/tdt4160/lib/handIn'
import { levelSlug, store, useLevels, type AnswerState } from '#/subjects/tdt4160/lib/store'

export const Route = createFileRoute('/tdt4160/eksamen/$id')({
  loader: ({ params }) => {
    const exam = getExam(params.id)
    if (!exam) throw notFound()
    return { title: `${exam.id.toUpperCase()} ${exam.title}` }
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? 'Eksamen'} · TDT4160` }] }),
  component: Page,
})

function Page() {
  const exam = getExam(Route.useParams().id)
  return exam ? <ExamPage key={exam.id} exam={exam} /> : null
}

const filters = { alle: 'Alle', nei: 'Ikke kan', usikker: 'Usikker', ny: 'Ikke vurdert' } as const
type Filter = keyof typeof filters

function ExamPage({ exam }: { exam: Exam }) {
  const navigate = Route.useNavigate()
  const hydrated = useHydrated()
  const anchor = usePageAnchor()
  const levels = useLevels('problems')
  const [filter, setFilter] = store.useStored<Filter>('ui:eksamen-filter', 'alle')
  const [onlyScope, setOnlyScope] = useOnlyScope()
  const scope = scopeOf(exam)
  const timer = useExamTimer(exam)
  const locked = timer.running
  const activeFilter = hydrated && !locked ? filter : 'alle'
  const [answers, setAnswers] = useState<{ open: boolean; overrides: Record<string, boolean> }>({ open: false, overrides: {} })
  const page = useRef<HTMLDivElement>(null)
  const toolbar = useRef<HTMLDivElement>(null)
  const all = exam.sections.flatMap((s) => s.problems)
  const outOfScope = new Set(onlyScope ? all.filter((p) => p.outOfScope).map((p) => p.id) : [])
  const shown = all.filter((p) => !outOfScope.has(p.id))
  const points = examPoints(exam)
  const known = hydrated ? shown.filter((p) => levels[`${exam.id}:${p.id}`] === 2).length : 0
  const matches = (id: string) =>
    !outOfScope.has(id) && (activeFilter === 'alle' || activeFilter === levelSlug(levels[`${exam.id}:${id}`]))
  const visible = (id: string) => matches(id) || anchor === problemAnchor(id)
  const visibleSections = exam.sections.filter((s) => s.problems.some((p) => visible(p.id)))
  const jumpSections = visibleSections.filter((s) => s.problems.some((p) => matches(p.id)))
  const answerOpen = (id: string) => answers.overrides[id] ?? answers.open
  const allOpen = shown.every((p) => answerOpen(p.id))
  const linkedProblem = all.find((p) => anchor === problemAnchor(p.id))
  const i = exams.indexOf(exam)
  const newer = exams[i - 1]
  const older = exams[i + 1]
  const [copied, setCopied] = useState(false)
  const copyAnswers = () => {
    const md = handInMd(exam, (id) => store.row<AnswerState>('answers', `${exam.id}:${id}`), (id) => !outOfScope.has(id))
    navigator.clipboard?.writeText(md).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }
  const clearAnswers = () => {
    const mine = store.rows<AnswerState>('answers').filter((r) => r.id.startsWith(`${exam.id}:`))
    if (!mine.length) return
    if (!confirm(`Tømme alle svarene dine i ${exam.id.toUpperCase()}? Det kan ikke angres.`)) return
    for (const r of mine) store.remove('answers', r.id)
  }
  const handIn = () => {
    timer.finish(true)
    setAnswers({ open: true, overrides: {} })
  }

  useEffect(() => {
    const bar = toolbar.current
    const content = page.current
    if (!bar || !content) return
    const measure = () => content.style.setProperty('--ux-toolbar-height', `${bar.offsetHeight}px`)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(bar)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!anchor.startsWith('o-') && !anchor.startsWith('s-')) return
    document.getElementById(anchor)?.scrollIntoView({ block: 'start' })
  }, [anchor])

  return (
    <div className="stack ux-exam" data-timed={locked || undefined} ref={page}>
      <Win
        title={`${exam.id.toUpperCase()} · ${exam.title}`}
        icon="floppy"
        as="h1"
        status={[
          relevanceInfo[exam.relevance].short,
          scope.out ? `${scope.inScope} av ${all.length} oppgaver i pensum` : `${all.length} oppgaver`,
          ...(points ? [`${points} poeng`] : []),
        ]}
      >
        <p className="lede">{exam.about}</p>
        {timer.result && !timer.running && (
          <p className="muted">
            Siste forsøk på tid: {duration(timer.result.seconds)}, {timer.result.completed ? 'levert' : 'tiden gikk ut'}.
          </p>
        )}
        {scope.out > 0 && (
          <div className="exam-scope-bar">
            {scope.share < 0.5 && <span className="oos">Mest utenfor pensum</span>}
            <span>
              <b>{scope.inScope} av {all.length}</b> oppgaver er pensum. De {scope.out} andre bygger på {scope.material.join(', ')}
              {onlyScope ? ' og er skjult.' : ', og er merket «Utenfor pensum».'}
            </span>
            <button type="button" className="btn btn-sm" onClick={() => setOnlyScope(!onlyScope)} disabled={!hydrated}>
              {onlyScope ? 'Vis dem' : 'Skjul dem'}
            </button>
          </div>
        )}
        <Progress done={known} total={shown.length} label={scope.out && onlyScope ? 'Oppgaver i pensum du kan' : 'Oppgaver du kan'} />
        <div className="row">
          <a className="btn btn-sm" href={exam.links.questions} target="_blank" rel="noreferrer">
            Oppgaver (PDF)
          </a>
          {!locked && (
            <a className="btn btn-sm" href={exam.links.solution} target="_blank" rel="noreferrer">
              Fasit (PDF)
            </a>
          )}
          {!locked && exam.links.attachment && (
            <a className="btn btn-sm" href={exam.links.attachment} target="_blank" rel="noreferrer">
              {exam.refcard ? 'Reference Card (PDF)' : 'Vedlegg (PDF)'}
            </a>
          )}
        </div>
      </Win>

      <div className="row ux-exam-toolbar" role="group" aria-label="Eksamensverktøy" ref={toolbar}>
        <select
          className="select ux-exam-jump"
          aria-label="Hopp til oppgave"
          value=""
          disabled={jumpSections.length === 0}
          onChange={(e) => {
            const id = e.target.value
            if (anchor === id) document.getElementById(id)?.scrollIntoView({ block: 'start' })
            else void navigate({ hash: id, resetScroll: false })
          }}
        >
          <option value="" disabled>Hopp til oppgave</option>
          {jumpSections.map((s) => <option key={s.num} value={`s-${s.num}`}>{s.num}. {s.title}</option>)}
        </select>
        {!locked && (
          <>
            <label className="row ux-filter">
              Vis
              <select
                className="select"
                value={activeFilter}
                onChange={(e) => {
                  setFilter(e.target.value as Filter)
                  if (linkedProblem) void navigate({ hash: '', replace: true, resetScroll: false })
                }}
              >
                {Object.entries(filters).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <button type="button" className="btn btn-sm" onClick={() => setAnswers({ open: !allOpen, overrides: {} })} disabled={visibleSections.length === 0}>
              {allOpen ? 'Skjul alle fasiter' : 'Vis alle fasiter'}
            </button>
          </>
        )}
        {locked && exam.links.attachment && (
          <a className="btn btn-sm" href={exam.links.attachment} target="_blank" rel="noreferrer">
            {exam.refcard ? 'Reference Card (PDF)' : 'Vedlegg (PDF)'}
          </a>
        )}
        <button type="button" className="btn btn-sm" onClick={copyAnswers} title="Kopier oppgavetekstene med svarene dine, uten fasit, så du kan sende dem til retting">
          {copied ? 'Kopiert ✓' : 'Kopier svar'}
        </button>
        <button type="button" className="btn btn-sm" onClick={clearAnswers} title="Tøm alle svarfeltene i eksamenen">
          Tøm svar
        </button>
        <ExamClock t={timer} onHandIn={handIn} />
      </div>

      {exam.cover && (
        <details key={locked ? 'paa-tid' : 'ovelse'} className="groupbox exam-cover" open={locked}>
          <summary>Forside: instrukser og hjelpemidler</summary>
          <Md>{exam.cover}</Md>
        </details>
      )}

      {visibleSections.length === 0 && <p className="sunken" role="status">Ingen oppgaver.</p>}
      {exam.sections.map((s) => (
        <Win
          key={s.num}
          id={`s-${s.num}`}
          title={`Oppgave ${s.num}: ${s.title}`}
          icon="chip"
          className={visibleSections.includes(s) ? 'ux-anchor' : 'ux-anchor ux-hidden'}
        >
          <SectionContext exam={exam.id} section={s} />
          {s.problems.map((p) => (
            <ProblemCard
              key={p.id}
              p={{ key: `${exam.id}:${p.id}`, exam, section: s, problem: p }}
              hidden={!visible(p.id)}
              locked={locked}
              answer={{
                open: answerOpen(p.id),
                setOpen: (open) => setAnswers((prev) => ({ ...prev, overrides: { ...prev.overrides, [p.id]: open } })),
              }}
            />
          ))}
          <SectionAssumptions examId={exam.id} section={s} />
          {sectionPoints(s) > 0 && <p className="exam-max">Maks poeng: {String(sectionPoints(s)).replace('.', ',')}</p>}
        </Win>
      ))}

      <div className="prevnext">
        {newer ? (
          <Link to="/tdt4160/eksamen/$id" params={{ id: newer.id }} className="btn">
            ← {newer.id.toUpperCase()} {newer.title}
          </Link>
        ) : (
          <span />
        )}
        {older && (
          <Link to="/tdt4160/eksamen/$id" params={{ id: older.id }} className="btn">
            {older.id.toUpperCase()} {older.title} →
          </Link>
        )}
      </div>
    </div>
  )
}
