import { CalendarCheck, Menu } from 'lucide-react'
import { useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { DashboardNav } from '@/components/layout/DashboardNav'
import { getDashboardTitle } from '@/components/layout/dashboard-nav'
import { SkipLink } from '@/components/layout/SkipLink'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

/*
 * SECURITY NOTE: this layout is presentation only. It is NOT access control.
 * Until Phase 2 adds authentication, membership checks and Row Level Security,
 * anyone can open /dashboard. Real authorization must be enforced in Supabase.
 */

// PLACEHOLDERS: replaced by the signed-in user and their business in Phase 2.
const workspaceName = 'Demo Barbershop'
const currentUser = { name: 'Demo Owner', role: 'Owner' }

function initialsOf(name: string) {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function Brand() {
  return (
    <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-sidebar-border px-5">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <CalendarCheck aria-hidden className="size-4" />
      </span>
      <div className="min-w-0 leading-tight">
        <p className="font-semibold tracking-tight">Schedora</p>
        <p className="truncate text-xs text-muted-foreground">{workspaceName}</p>
      </div>
    </div>
  )
}

export function DashboardLayout() {
  const { pathname } = useLocation()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="min-h-svh bg-background">
      <SkipLink />

      <aside className="hidden border-r border-sidebar-border bg-sidebar lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <Brand />
        <DashboardNav label="Dashboard" />
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur-sm sm:px-6">
          <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="-ml-2 lg:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu aria-hidden />
            </SheetTrigger>
            <SheetContent side="left" className="gap-0 bg-sidebar p-0">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">
                Move between sections of your dashboard.
              </SheetDescription>
              <div className="flex h-full flex-col">
                <Brand />
                <DashboardNav label="Dashboard menu" onNavigate={() => setMobileNavOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>

          <h1 className="truncate text-base font-semibold tracking-tight sm:text-lg">
            {getDashboardTitle(pathname)}
          </h1>

          <div className="ml-auto flex items-center gap-3">
            <div className="text-right leading-tight max-sm:sr-only">
              <p className="text-sm font-medium">{currentUser.name}</p>
              <p className="text-xs text-muted-foreground">{currentUser.role}</p>
            </div>
            <span
              aria-hidden
              className="flex size-9 items-center justify-center rounded-full bg-accent text-sm font-medium text-accent-foreground"
            >
              {initialsOf(currentUser.name)}
            </span>
          </div>
        </header>

        <main id="main-content" tabIndex={-1} className="px-4 py-6 outline-none sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
