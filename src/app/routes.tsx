import type { RouteObject } from 'react-router'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { PagePlaceholder } from '@/components/shared/PagePlaceholder'
import { PlaceholderPage } from '@/components/shared/PlaceholderPage'

export const routes: RouteObject[] = [
  { path: '/', element: <PlaceholderPage title="Marketing landing page" /> },
  { path: '/login', element: <PlaceholderPage title="Login" /> },
  { path: '/register', element: <PlaceholderPage title="Register" /> },
  { path: '/onboarding', element: <PlaceholderPage title="Onboarding" /> },

  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <PagePlaceholder title="Overview" showHeading={false} /> },
      { path: 'calendar', element: <PagePlaceholder title="Calendar" showHeading={false} /> },
      { path: 'bookings', element: <PagePlaceholder title="Bookings" showHeading={false} /> },
      { path: 'services', element: <PagePlaceholder title="Services" showHeading={false} /> },
      { path: 'staff', element: <PagePlaceholder title="Staff" showHeading={false} /> },
      { path: 'customers', element: <PagePlaceholder title="Customers" showHeading={false} /> },
      {
        path: 'availability',
        element: <PagePlaceholder title="Availability" showHeading={false} />,
      },
      { path: 'analytics', element: <PagePlaceholder title="Analytics" showHeading={false} /> },
      { path: 'settings', element: <PagePlaceholder title="Settings" showHeading={false} /> },
    ],
  },

  {
    path: '/:businessSlug',
    element: <PublicLayout />,
    children: [
      { index: true, element: <PagePlaceholder title="Public business page" /> },
      { path: 'services', element: <PagePlaceholder title="Public services" /> },
      { path: 'book', element: <PagePlaceholder title="Booking flow" /> },
      { path: 'success', element: <PagePlaceholder title="Booking confirmation" /> },
    ],
  },

  { path: '*', element: <PlaceholderPage title="Page not found" /> },
]
