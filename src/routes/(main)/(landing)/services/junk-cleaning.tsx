import JunkRemovalComponent from '#/components/homepage/servicepage-components/JunkRemoveComponent'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(main)/(landing)/services/junk-cleaning',
)({
  head: () => ({
    meta: [
      { title: 'Junk Removal Montreal | Affordable Home Clear-Outs' },
      {
        name: 'description',
        content:
          'Need junk removal in Montreal? Request an affordable residential junk removal quote for household clutter and home decluttering.',
      },
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <JunkRemovalComponent />
  </div>
}
