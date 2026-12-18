import {
  CalendarDays,
  ChartColumn,
  ClipboardList,
  Clock,
  LayoutDashboard,
  Scissors,
  Settings,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'

export interface DashboardNavItem {
  title: string
  to: string
  icon: LucideIcon
  /** Match the exact path only (needed for the overview route). */
  end?: boolean
}

/** Navigation groups, in display order. Routes match src/app/routes.tsx. */
export const dashboardNavGroups: DashboardNavItem[][] = [
  [
    { title: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
    { title: 'Calendar', to: '/dashboard/calendar', icon: CalendarDays },
    { title: 'Bookings', to: '/dashboard/bookings', icon: ClipboardList },
  ],
  [
    { title: 'Services', to: '/dashboard/services', icon: Scissors },
    { title: 'Staff', to: '/dashboard/staff', icon: UserRound },
    { title: 'Customers', to: '/dashboard/customers', icon: Users },
    { title: 'Availability', to: '/dashboard/availability', icon: Clock },
  ],
  [{ title: 'Analytics', to: '/dashboard/analytics', icon: ChartColumn }],
]

/** Pinned to the bottom of the navigation. */
export const dashboardSettingsItem: DashboardNavItem = {
  title: 'Settings',
  to: '/dashboard/settings',
  icon: Settings,
}

const allItems = [...dashboardNavGroups.flat(), dashboardSettingsItem]

export function getDashboardTitle(pathname: string): string {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return allItems.find((item) => item.to === normalized)?.title ?? 'Dashboard'
}
