import SnowClearingPage from '#/components/homepage/servicepage-components/SnowCleaningComponent'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(main)/(landing)/services/snow-cleaning',
)({
  head: () => ({
    meta: [
      { title: 'Snow Removal Montreal | Residential Snow Clearing' },
      {
        name: 'description',
        content:
          'Reliable residential snow removal in Montreal for driveways, sidewalks, walkways and stairs. Explore one-time and seasonal snow clearing.',
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <SnowClearingPage />
  </div>
}
