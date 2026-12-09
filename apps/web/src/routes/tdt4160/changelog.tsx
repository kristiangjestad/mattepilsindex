import { Link, createFileRoute } from '@tanstack/react-router'
import { Win } from '#/subjects/tdt4160/components/ui'
import { changeKinds, releases } from '#/subjects/tdt4160/data/changelog'

export const Route = createFileRoute('/tdt4160/changelog')({
  head: () => ({ meta: [{ title: 'Changelog · TDT4160' }] }),
  component: Changelog,
})

const dateFormat = new Intl.DateTimeFormat('nb-NO', { dateStyle: 'long', timeZone: 'UTC' })

function Changelog() {
  return (
    <Win title="Changelog" icon="notepad" as="h1" bodyClass="changelog">
      {releases.map(({ date, title, intro, areas }) => {
        const counts = { rettet: 0, 'lagt til': 0, presisert: 0, 'ny øving': 0 }
        for (const { changes } of areas) {
          for (const { kind } of changes) counts[kind]++
        }
        const kinds = changeKinds.filter((kind) => counts[kind] > 0)

        return (
          <article className="changelog-release" key={date} aria-labelledby={`changelog-${date}`}>
            <header>
              <time dateTime={date} className="muted">{dateFormat.format(new Date(date))}</time>
              <h2 id={`changelog-${date}`}>{title}</h2>
              <p>{intro}</p>
              {kinds.length > 0 ? (
                <ul className="row changelog-summary" role="list" aria-label="Antall endringer per type">
                  {kinds.map((kind) => (
                    <li key={kind} className="tag">{counts[kind]} {kind === 'ny øving' && counts[kind] > 1 ? 'nye øvinger' : kind}</li>
                  ))}
                </ul>
              ) : null}
            </header>
            {areas.map(({ area, link, changes }) => (
              <section className="sunken changelog-area" key={area}>
                <h3><Link from="/tdt4160" href={link}>{area}</Link></h3>
                <ul className="changelog-changes" role="list">
                  {changes.map(({ kind, title, detail, source }) => (
                    <li key={title}>
                      <h4><span className="tag">{kind}</span> {title}</h4>
                      <p>{detail}</p>
                      <p className="muted changelog-source">Kilde: {source}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </article>
        )
      })}
    </Win>
  )
}
