import GrassMowingComponent from '#/components/homepage/servicepage-components/GrassCleaningComponent'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(main)/(landing)/services/grass-cleaning',
)({
  head: () => ({
    meta: [
      { title: 'Lawn Mowing Montreal | Residential Lawn Care' },
      {
        name: 'description',
        content:
          'Book affordable lawn mowing in Montreal. Get residential grass cutting and lawn maintenance tailored to the size of your property.',
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <GrassMowingComponent />
  </div>
}
