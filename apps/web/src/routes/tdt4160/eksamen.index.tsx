// Alle eksamenene, gruppert etter hvor relevante de er. De eldre settene har oppgaver utenfor pensum: lista viser hvor mye
// som er pensum, sorterer settene etter det, og kan skjule resten (samme valg som på eksamenssidene).
// Markdown-versjonen står i src/subjects/tdt4160/context.ts ('/eksamen').
import { Link, createFileRoute } from '@tanstack/react-router'
import { useHydrated } from '#/shared/state/store'
import { Icon } from '#/subjects/tdt4160/components/Icon'
import { Dot, Win } from '#/subjects/tdt4160/components/ui'
import { examPoints, exams } from '#/subjects/tdt4160/data/exams'
import { relevanceInfo, scopeOf, useOnlyScope } from '#/subjects/tdt4160/lib/exams'
import type { Relevance } from '#/subjects/tdt4160/data/types'
import { useLevels } from '#/subjects/tdt4160/lib/store'

export const Route = createFileRoute('/tdt4160/eksamen/')({
  head: () => ({ meta: [{ title: 'Eksamener · TDT4160' }] }),
  component: Exams,
})

function Exams() {
  const hydrated = useHydrated()
  const levels = useLevels('problems')
  const [onlyScope, setOnlyScope] = useOnlyScope()
  const hide = !hydrated || onlyScope
  const scopes = new Map(exams.map((e) => [e, scopeOf(e)]))
  const share = (e: (typeof exams)[number]) => scopes.get(e)!.share
  const groups = ([1, 2, 3] as Relevance[])
    .map((r) => ({ r, list: exams.filter((e) => e.relevance === r).sort((a, b) => share(b) - share(a)) }))
    .filter((g) => g.list.length)
  const total = exams.reduce((n, e) => n + scopes.get(e)!.total, 0)
  const out = exams.reduce((n, e) => n + scopes.get(e)!.out, 0)

  return (
    <Win title="Eksamener" icon="floppy" as="h1" status={[`${exams.length} eksamener`, hide ? `${total - out} oppgaver i pensum` : `${total} oppgaver`]}>
      {out > 0 && (
        <label className="row exam-scope-toggle">
          <input type="checkbox" checked={hide} onChange={(e) => setOnlyScope(e.target.checked)} />
          <span>
            Skjul oppgaver utenfor pensum <span className="muted">({out} av {total}, alle i de eldre settene)</span>
          </span>
        </label>
      )}
      {groups.map(({ r, list }) => (
        <div key={r} className="stack" style={{ gap: 6 }}>
          <div>
            <h2 className="section-title">
              {relevanceInfo[r].name}
            </h2>
            {list.some((e) => scopes.get(e)!.out > 0) && <p className="muted exam-scope-note">Sortert etter hvor stor del som er pensum.</p>}
          </div>
          <ul className="files sunken" style={{ padding: 0 }}>
            {list.map((e) => {
              const scope = scopes.get(e)!
              const ps = e.sections.flatMap((s) => s.problems).filter((p) => !hide || !p.outOfScope)
              const known = hydrated ? ps.filter((p) => levels[`${e.id}:${p.id}`] === 2).length : 0
              return (
                <li key={e.id}>
                  <Link to="/tdt4160/eksamen/$id" params={{ id: e.id }} className="file">
                    <Icon name="floppy" large />
                    <span className="file-main">
                      <span className="file-name">
                        {e.id.toUpperCase()} · {e.title}
                      </span>
                      <span className="file-sub muted">{e.about}</span>
                      {scope.out > 0 && (
                        <span className="file-sub exam-scope">
                          {scope.share < 0.5 && <span className="oos">Mest utenfor pensum</span>}
                          <span>
                            <b>{scope.inScope} av {scope.total}</b> oppgaver er pensum. {hide ? 'Skjult' : 'Merket'}: {scope.material.join(', ')}.
                          </span>
                        </span>
                      )}
                      <span className="pips" aria-hidden="true" style={{ marginTop: 4 }}>
                        {ps.map((p) =>
                          p.outOfScope ? (
                            <i key={p.id} className="dot dot-oos" title="Utenfor pensum" />
                          ) : (
                            <Dot key={p.id} level={hydrated ? levels[`${e.id}:${p.id}`] : undefined} />
                          ),
                        )}
                      </span>
                    </span>
                    <span className="file-end">
                      <span className="pbar-label">
                        {known}/{ps.length} kan
                        {examPoints(e) ? ` · ${examPoints(e)} p` : ''}
                      </span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </Win>
  )
}
