import { NavLink } from 'react-router'
import {
  dashboardNavGroups,
  dashboardSettingsItem,
  type DashboardNavItem,
} from '@/components/layout/dashboard-nav'
import { cn } from '@/lib/utils'

interface DashboardNavProps {
  /** Accessible name for this navigation landmark. */
  label: string
  /** Called after a link is activated (used to close the mobile menu). */
  onNavigate?: () => void
}

function NavItem({ item, onNavigate }: { item: DashboardNavItem; onNavigate?: () => void }) {
  const Icon = item.icon

  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
          isActive
            ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
            : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground',
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            aria-hidden
            className={cn(
              'size-4 shrink-0',
              isActive ? 'text-primary' : 'group-hover:text-foreground',
            )}
          />
          {item.title}
        </>
      )}
    </NavLink>
  )
}

export function DashboardNav({ label, onNavigate }: DashboardNavProps) {
  return (
    <nav aria-label={label} className="flex flex-1 flex-col gap-4 overflow-y-auto px-3 py-4">
      {dashboardNavGroups.map((group, index) => (
        <ul
          key={group[0].to}
          className={cn(
            'flex flex-col gap-0.5',
            index > 0 && 'border-t border-sidebar-border pt-4',
          )}
        >
          {group.map((item) => (
            <li key={item.to}>
              <NavItem item={item} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      ))}
      <ul className="mt-auto flex flex-col gap-0.5 border-t border-sidebar-border pt-4">
        <li>
          <NavItem item={dashboardSettingsItem} onNavigate={onNavigate} />
        </li>
      </ul>
    </nav>
  )
}
