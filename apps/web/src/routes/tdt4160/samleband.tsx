import { Link, createFileRoute } from '@tanstack/react-router'
import { Pipeline } from '#/subjects/tdt4160/components/Pipeline'
import { Win } from '#/subjects/tdt4160/components/ui'

export const Route = createFileRoute('/tdt4160/samleband')({
  validateSearch: (s: Record<string, unknown>): { modus?: 'ov' } => s.modus === 'ov' ? { modus: 'ov' } : {},
  head: () => ({ meta: [{ title: 'Samlebånd · TDT4160' }] }),
  component: Page,
})

function Page() {
  const modus = Route.useSearch({ select: (s) => s.modus }) ?? 'utforsk'
  const navigate = Route.useNavigate()
  return (
    <Win
      title="Samlebånd"
      icon="chip"
      as="h1"
      menu={
        <Link to="/tdt4160/tema/$id" params={{ id: '5' }}>T5 Samlebåndsprosessorer</Link>
      }
    >
      <Pipeline mode={modus} onMode={(mode) => navigate({
        search: mode === 'ov' ? { modus: mode } : {}, replace: true, resetScroll: false,
      })} />
    </Win>
  )
}
