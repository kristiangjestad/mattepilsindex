// Flersykelprosessoren på egen side (components/Multicycle.tsx): datastien fra kont 2026 og ordinær 2024.
// ?modus=kontroll eller ?modus=baklengs åpner rett i øvingen.
import { Link, createFileRoute } from '@tanstack/react-router'
import { Multicycle, isMcMode, type McMode } from '#/subjects/tdt4160/components/Multicycle'
import { Win } from '#/subjects/tdt4160/components/ui'

export const Route = createFileRoute('/tdt4160/flersykel')({
  validateSearch: (s: Record<string, unknown>): { modus?: McMode } => (isMcMode(s.modus) && s.modus !== 'utforsk' ? { modus: s.modus } : {}),
  head: () => ({ meta: [{ title: 'Flersykelprosessor · TDT4160' }] }),
  component: Page,
})

function Page() {
  const modus = Route.useSearch({ select: (s) => s.modus }) ?? 'utforsk'
  const navigate = Route.useNavigate()
  return (
    <Win
      title="Flersykelprosessor"
      icon="chip"
      as="h1"
      menu={
        <>
          <span>Datastien fra kont 2026 og ordinær 2024</span>
          <Link to="/tdt4160/tema/$id" params={{ id: '4' }}>
            T4 Flersykelprosessor
          </Link>
          <Link to="/tdt4160/datasti">Enkeltsykel</Link>
        </>
      }
    >
      <p className="lede">Kontrollordet per sykel er kont 2026 oppgave 4 og ordinær 2024 oppgave 3. Gå sykel for sykel, se hva som ligger i registrene, og øv på å sette signalene selv.</p>
      <Multicycle mode={modus} onMode={(m) => navigate({ search: m === 'utforsk' ? {} : { modus: m }, replace: true, resetScroll: false })} />
    </Win>
  )
}
