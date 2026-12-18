import { createBrowserRouter } from 'react-router'
import { PlaceholderPage } from '@/components/shared/PlaceholderPage'

export const router = createBrowserRouter([
  { path: '/', element: <PlaceholderPage title="Marketing landing page" /> },
  { path: '/login', element: <PlaceholderPage title="Login" /> },
  { path: '/register', element: <PlaceholderPage title="Register" /> },
  { path: '/onboarding', element: <PlaceholderPage title="Onboarding" /> },

  { path: '/dashboard', element: <PlaceholderPage title="Dashboard overview" /> },
  { path: '/dashboard/calendar', element: <PlaceholderPage title="Calendar" /> },
  { path: '/dashboard/bookings', element: <PlaceholderPage title="Bookings" /> },
  { path: '/dashboard/services', element: <PlaceholderPage title="Services" /> },
  { path: '/dashboard/staff', element: <PlaceholderPage title="Staff" /> },
  { path: '/dashboard/customers', element: <PlaceholderPage title="Customers" /> },
  { path: '/dashboard/availability', element: <PlaceholderPage title="Availability" /> },
  { path: '/dashboard/analytics', element: <PlaceholderPage title="Analytics" /> },
  { path: '/dashboard/settings', element: <PlaceholderPage title="Settings" /> },

  { path: '/:businessSlug', element: <PlaceholderPage title="Public business page" /> },
  { path: '/:businessSlug/services', element: <PlaceholderPage title="Public services" /> },
  { path: '/:businessSlug/book', element: <PlaceholderPage title="Booking flow" /> },
  { path: '/:businessSlug/success', element: <PlaceholderPage title="Booking confirmation" /> },

  { path: '*', element: <PlaceholderPage title="Page not found" /> },
])
