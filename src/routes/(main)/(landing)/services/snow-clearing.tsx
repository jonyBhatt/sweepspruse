import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/(main)/(landing)/services/snow-clearing',
)({
  beforeLoad: () => {
    throw redirect({
      to: '/services/snow-cleaning',
      statusCode: 301,
    })
  },
})
