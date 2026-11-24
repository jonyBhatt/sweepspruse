import { OverviewSection } from '#/components/admin-components/overview/OverviewSection'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/(dashboard)/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <OverviewSection />
    </div>
  )
}
