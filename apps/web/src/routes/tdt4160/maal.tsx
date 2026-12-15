// Læringsmålene: hvert punkt i læringsutbyttet med kort svar, hva foreleseren la vekt på, lysbildene og
// eksamensoppgavene. To moduser: les gjennom alt, eller gå gjennom ett og ett punkt og vurder deg selv.
// Markdown-versjonen står i src/subjects/tdt4160/context.ts ('/maal').
import { Link, createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { Md } from '#/shared/components/Md'
import { useHydrated } from '#/shared/state/store'
import { PracticeKeys } from '#/subjects/tdt4160/components/PracticeKeys'
import { LevelPicker, Progress, Win } from '#/subjects/tdt4160/components/ui'
import { allPoints, examLink, examWeight, goals, momentsOfGoal, recentExamCount, slideLink, type Goal, type GoalPoint, type PointRef } from '#/subjects/tdt4160/data/goals'
import { clock } from '#/subjects/tdt4160/data/transcripts'
import { whereName } from '#/subjects/tdt4160/data/lectureGuide'
import { usePracticeShortcuts } from '#/subjects/tdt4160/lib/practice-shortcuts'
import { setGoalLevel, store, useLevels, type Level } from '#/subjects/tdt4160/lib/store'

export const Route = createFileRoute('/tdt4160/maal')({
  head: () => ({ meta: [{ title: 'Læringsmål · TDT4160' }] }),
  component: Goals,
})

type Mode = 'les' | 'ov'
type Filter = 'alle' | 'igjen'
type Order = 'pensum' | 'eksamen'

/** Ankeret til et mål på siden: 'T3.1' → 'T3-1'. */
const goalAnchor = (id: string) => id.replace('.', '-')

function Goals() {
  const hydrated = useHydrated()
  const levels = useLevels('goals')
  const [mode, setMode] = store.useStored<Mode>('ui:maal-modus', 'les')
  const [filter, setFilter] = store.useStored<Filter>('ui:maal-filter', 'alle')
  const [order, setOrder] = store.useStored<Order>('ui:maal-rekkefolge', 'pensum')
  const lv = (key: string) => (hydrated ? levels[key] : undefined)

  const sorted = useMemo(() => (order === 'pensum' ? goals : [...goals].sort((a, b) => examWeight(b) - examWeight(a))), [order])
  const known = allPoints.filter((p) => lv(p.key) === 2).length
  const shaky = allPoints.filter((p) => lv(p.key) === 0 || lv(p.key) === 1).length

  return (
    <main>
      <Win
        as="h1"
        icon="star"
        title="Læringsmål"
        status={[`${allPoints.length} punkter i ${goals.length} mål`, `${known} kan`, `${shaky} usikre`]}
      >
        {mode === 'les' && (
        <p className="muted" style={{ margin: 0 }}>
          Hvert punkt i læringsutbyttet med et kort svar, hva Magnus la vekt på i forelesningene, lysbildene, stedene i opptakene og eksamensoppgavene som prøver det. «{recentExamCount} sett» er eksamenene med dagens pensum. Alt han sa om eksamen står på{' '}
          <Link to="/tdt4160/transkripsjon" hash="eksamen">
            Transkripsjon
          </Link>
          .
        </p>
        )}
        {mode === 'les' && <Progress done={known} total={allPoints.length} label="Punkter du kan" />}
        <div className="row">
          <div className="lvl-pick" role="group" aria-label="Modus">
            <button type="button" className="btn btn-sm" aria-pressed={mode === 'les'} onClick={() => setMode('les')}>
              Les gjennom
            </button>
            <button type="button" className="btn btn-sm" aria-pressed={mode === 'ov'} onClick={() => setMode('ov')}>
              Gå gjennom ett og ett
            </button>
          </div>
          <div className="lvl-pick" role="group" aria-label="Utvalg">
            <button type="button" className="btn btn-sm" aria-pressed={filter === 'alle'} onClick={() => setFilter('alle')}>
              Alle
            </button>
            <button type="button" className="btn btn-sm" aria-pressed={filter === 'igjen'} onClick={() => setFilter('igjen')}>
              Ikke «kan» ennå
            </button>
          </div>
          <div className="lvl-pick" role="group" aria-label="Rekkefølge">
            <button type="button" className="btn btn-sm" aria-pressed={order === 'pensum'} onClick={() => setOrder('pensum')}>
              Pensumrekkefølge
            </button>
            <button type="button" className="btn btn-sm" aria-pressed={order === 'eksamen'} onClick={() => setOrder('eksamen')}>
              Mest eksamen først
            </button>
          </div>
        </div>
        {mode === 'les' && <GoalIndex goals={sorted} lv={lv} />}
      </Win>

      {mode === 'les' ? <ReadAll goals={sorted} filter={filter} lv={lv} /> : <Walkthrough goals={sorted} filter={filter} lv={lv} ready={hydrated} />}
    </main>
  )
}

type Lv = (key: string) => Level | undefined

/** Hopp til et mål, med hvor mange punkter du kan. */
function GoalIndex({ goals, lv }: { goals: Goal[]; lv: Lv }) {
  return (
    <nav className="chips" aria-label="Mål">
      {goals.map((g) => {
        const done = g.points.filter((p) => lv(`${g.id}.${p.id}`) === 2).length
        return (
          <a key={g.id} className="chip" href={`#${goalAnchor(g.id)}`} title={g.title}>
            {g.id} <span className="muted">{done}/{g.points.length}</span>
          </a>
        )
      })}
    </nav>
  )
}

function ReadAll({ goals, filter, lv }: { goals: Goal[]; filter: Filter; lv: Lv }) {
  const [show, setShow] = store.useStored<boolean>('ui:maal-svar', true)
  const shown = goals
    .map((g) => ({ g, points: g.points.filter((p) => filter === 'alle' || lv(`${g.id}.${p.id}`) !== 2) }))
    .filter((x) => x.points.length)
  return (
    <>
      <div className="row" style={{ margin: '0 var(--gut)' }}>
        <label className="row" style={{ gap: 6 }}>
          <input type="checkbox" checked={show} onChange={(e) => setShow(e.currentTarget.checked)} />
          Vis svarene (skru av for å teste deg selv)
        </label>
      </div>
      {shown.length === 0 && (
        <Win title="Ferdig" icon="star">
          <p>Du har merket alle punktene som «kan». Bytt til «Alle» for å lese gjennom igjen.</p>
        </Win>
      )}
      {shown.map(({ g, points }) => (
        <Win key={g.id} id={goalAnchor(g.id)} className="ux-anchor" icon="folder" title={`${g.id} ${g.title}`} menu={<GoalMeta goal={g} />}>
          <GoalExams goal={g} />
          <GoalMoments goal={g} />
          {points.map((p) => (
            <PointItem key={p.id} goal={g} point={p} level={lv(`${g.id}.${p.id}`)} open={show} />
          ))}
        </Win>
      ))}
    </>
  )
}

/** Eksamensvekt, lysbilder, pensum og tema for et mål. */
function GoalMeta({ goal }: { goal: Goal }) {
  const w = examWeight(goal)
  return (
    <span className="row" style={{ gap: 10, fontSize: '0.8125rem' }}>
      <span title="Eksamenene med dagens pensum som har en oppgave på målet">{w ? `${w} av ${recentExamCount} sett` : 'Sjelden på eksamen'}</span>
      <span>P&amp;H {goal.chapters}</span>
      {goal.slides.map((s) => (
        <Slide key={s} ref_={s} />
      ))}
      <Link to="/tdt4160/tema/$id" params={{ id: goal.topic }}>
        Tema {goal.topic}
      </Link>
    </span>
  )
}

function Slide({ ref_ }: { ref_: string }) {
  const s = slideLink(ref_)
  if (!s) return null
  return (
    <Link to="/tdt4160/pdf" search={{ f: s.f, ...(s.s > 1 ? { s: s.s } : {}) }} title={`Lysbildene fra ${s.lecture.title}`}>
      {s.label}
    </Link>
  )
}

function ExamChips({ refs }: { refs: string[] }) {
  if (!refs.length) return null
  return (
    <span className="chips">
      {refs.map((r) => {
        const e = examLink(r)
        if (!e) return null
        return (
          <Link key={r} to="/tdt4160/eksamen/$id" params={{ id: e.exam.id }} hash={e.hash} className={`chip ${e.exam.relevance > 1 ? 'stale' : ''}`} title={e.title}>
            {e.label}
          </Link>
        )
      })}
    </span>
  )
}

/** Eksamensoppgavene læringsutbyttebeskrivelsen viser til for målet. */
function GoalExams({ goal }: { goal: Goal }) {
  if (!goal.exam.length) return null
  return (
    <div className="row" style={{ fontSize: '0.8125rem' }}>
      <span className="muted">Eksamen:</span>
      <ExamChips refs={goal.exam} />
    </div>
  )
}

/** Stedene i opptakene der målet forklares, med lenke til tidspunktet. */
function GoalMoments({ goal }: { goal: Goal }) {
  const ms = momentsOfGoal(goal.id)
  if (!ms.length) return null
  return (
    <details style={{ fontSize: '0.875rem' }}>
      <summary>I opptakene ({ms.length})</summary>
      <ul style={{ margin: '6px 0 0', paddingLeft: '1.1rem' }}>
        {ms.map((m) => (
          <li key={`${m.lecture.id}-${m.part}-${m.t}`}>
            <Link to="/tdt4160/video/$id" params={{ id: m.lecture.id }} search={{ ...(m.part === 2 ? { time: 2 } : {}), t: Math.floor(m.t) }}>
              {whereName(m.lecture, m.part)} {clock(m.t)}
            </Link>
            : {m.what}
          </li>
        ))}
      </ul>
    </details>
  )
}

/** Svaret, foreleserens vinkling, lysbildene og eksamensoppgavene til et punkt. */
function PointBody({ point, labelled }: { point: GoalPoint; labelled?: boolean }) {
  const exam = point.exam ?? []
  return (
    <div className="answer">
      {labelled && <span className="answer-label">Svar</span>}
      <Md>{point.answer}</Md>
      {point.said && (
        <div className="goal-said">
          <span className="answer-label">Foreleseren</span>
          <Md>{point.said}</Md>
        </div>
      )}
      {(point.slides?.length || exam.length > 0) && (
        <div className="row goal-src">
          <span className="muted">Kilder:</span>
          {point.slides?.map((s) => <Slide key={s} ref_={s} />)}
          <ExamChips refs={exam} />
        </div>
      )}
    </div>
  )
}

function PointItem({ goal, point, level, open }: { goal: Goal; point: GoalPoint; level: Level | undefined; open: boolean }) {
  const hydrated = useHydrated()
  const [peek, setPeek] = useState(false)
  const key = `${goal.id}.${point.id}`
  const visible = open || peek
  return (
    <div className="qa">
      <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
        <div style={{ flex: 1 }}>
          <Md>{point.text}</Md>
        </div>
        <LevelPicker label={`Hvor godt kan du «${point.text}»?`} level={level} disabled={!hydrated} onChange={(l) => setGoalLevel(key, l)} />
      </div>
      {!open && (
        <div>
          <button type="button" className="btn btn-sm" aria-expanded={peek} onClick={() => setPeek(!peek)}>
            {peek ? 'Skjul svar' : 'Vis svar'}
          </button>
        </div>
      )}
      {visible && <PointBody point={point} />}
    </div>
  )
}

const DONE = 'ferdig'

/** Ett punkt om gangen: tenk gjennom svaret, vis det, vurder deg selv, og neste kommer. */
function Walkthrough({ goals, filter, lv, ready }: { goals: Goal[]; filter: Filter; lv: Lv; ready: boolean }) {
  // Køen låses når gjennomgangen starter, så et punkt du nettopp merket «kan» ikke forsvinner under deg.
  const queue = useMemo(() => {
    const pts: PointRef[] = goals.flatMap((goal) => goal.points.map((point) => ({ goal, point, key: `${goal.id}.${point.id}` })))
    return filter === 'alle' ? pts : pts.filter((p) => lv(p.key) !== 2)
  }, [goals, filter, ready])
  // Hvor du er, lagres som punktet (ikke som et tall), så du kommer tilbake til det samme punktet selv om rekkefølgen
  // eller utvalget er byttet. Finnes det ikke i køen lenger (du merket det «kan»), fortsetter du med det neste.
  const [pos, setPos] = store.useStored<string>('ui:maal-punkt', '')
  const i = useMemo(() => {
    if (pos === DONE) return queue.length
    const at = queue.findIndex((p) => p.key === pos)
    if (at >= 0 || !pos) return Math.max(at, 0)
    const all = goals.flatMap((g) => g.points.map((p) => `${g.id}.${p.id}`))
    const from = all.indexOf(pos)
    if (from < 0) return 0
    const next = queue.findIndex((p) => all.indexOf(p.key) > from)
    return next < 0 ? queue.length : next
  }, [pos, queue, goals])
  const [open, setOpen] = useState(false)
  const cur = queue[Math.min(i, queue.length - 1)]

  const go = (n: number) => {
    const to = Math.max(0, Math.min(n, queue.length))
    setPos(to >= queue.length ? DONE : queue[to].key)
    setOpen(false)
  }
  const rate = (level: Level | undefined) => {
    if (!cur) return
    setGoalLevel(cur.key, level)
    if (level !== undefined) go(i + 1)
  }
  usePracticeShortcuts(ready && cur && i < queue.length ? () => go(i + 1) : undefined, () => setOpen((o) => !o), rate, () => go(i - 1))

  if (!queue.length || i >= queue.length)
    return (
      <Win title="Ferdig" icon="star">
        <p>{queue.length ? `Du har gått gjennom ${queue.length} punkter.` : 'Ingen punkter igjen i utvalget.'}</p>
        <div className="row">
          <button type="button" className="btn" onClick={() => go(0)} disabled={!queue.length}>
            Start på nytt
          </button>
        </div>
      </Win>
    )

  const { goal, point, key } = cur
  const nth = goal.points.indexOf(point) + 1
  const w = examWeight(goal)
  return (
    <Win icon="joystick" title="Gjennomgang" status={[`${i + 1} av ${queue.length}`, `${queue.length - i - 1} igjen`]} bodyClass="gw">
      <Progress done={i} total={queue.length} label="Gjennomgått" />

      <div className="gw-goal">
        <span className="gw-id">{goal.id}</span>
        <span className="gw-title">{goal.title}</span>
        <span className="gw-tags">
          <span className="gw-tag">
            punkt {nth} av {goal.points.length}
          </span>
          <span className={`gw-tag ${w >= 3 ? 'hot' : ''}`} title="Eksamenene med dagens pensum som har en oppgave på målet">
            {w ? `${w} av ${recentExamCount} sett` : 'sjelden på eksamen'}
          </span>
        </span>
      </div>

      <div className="goal-card">
        <Md>{point.text}</Md>
      </div>

      {open ? (
        <PointBody point={point} labelled />
      ) : (
        <div className="gw-reveal">
          <p className="muted">Forklar det høyt eller skriv det ned først.</p>
          <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
            Vis svar <kbd>F</kbd>
          </button>
        </div>
      )}

      <div className={`gw-rate ${open ? 'on' : ''}`}>
        <span className="gw-label">Hvor godt kunne du det?</span>
        <LevelPicker label="Hvor godt kan du dette?" level={ready ? lv(key) : undefined} disabled={!ready} onChange={rate} />
      </div>

      <div className="gw-nav">
        <button type="button" className="btn btn-sm" onClick={() => go(i - 1)} disabled={i === 0}>
          ← Forrige
        </button>
        <PracticeKeys answer="svar" />
        <button type="button" className="btn btn-sm" onClick={() => go(i + 1)}>
          Hopp over →
        </button>
      </div>

      <details className="gw-more">
        <summary>Mer om {goal.id}: pensum, eksamen og opptak</summary>
        <GoalMeta goal={goal} />
        <GoalExams goal={goal} />
        <GoalMoments goal={goal} />
      </details>
    </Win>
  )
}
