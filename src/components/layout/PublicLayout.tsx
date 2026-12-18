import { Link, NavLink, Outlet, useMatch, useParams } from 'react-router'
import { SkipLink } from '@/components/layout/SkipLink'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// PLACEHOLDER: the real business name, logo and details are loaded from the
// database in Phase 4. Until then we derive a display name from the URL slug.
// The slug is untrusted input: it is only ever rendered as text.
function placeholderBusinessName(slug: string) {
  const name = slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
  return name || 'Business'
}

function tabClass({ isActive }: { isActive: boolean }) {
  return cn(
    '-mb-px border-b-2 px-3 py-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
    isActive
      ? 'border-primary text-foreground'
      : 'border-transparent text-muted-foreground hover:text-foreground',
  )
}

export function PublicLayout() {
  const { businessSlug = '' } = useParams()
  const onBookPage = useMatch('/:businessSlug/book')
  const onSuccessPage = useMatch('/:businessSlug/success')

  const name = placeholderBusinessName(businessSlug)
  const base = `/${encodeURIComponent(businessSlug)}`
  const showBookNow = !onBookPage && !onSuccessPage

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SkipLink />

      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3 sm:px-6">
          <span
            aria-hidden
            className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-lg font-semibold text-primary-foreground"
          >
            {name.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate font-semibold tracking-tight">{name}</p>
            <p className="truncate text-sm text-muted-foreground">Book your appointment online</p>
          </div>
          {showBookNow && (
            <Link to={`${base}/book`} className={buttonVariants({ size: 'sm' })}>
              Book now
            </Link>
          )}
        </div>
        <nav aria-label="Business pages" className="mx-auto flex max-w-3xl gap-1 px-1 sm:px-3">
          <NavLink to={base} end className={tabClass}>
            About
          </NavLink>
          <NavLink to={`${base}/services`} className={tabClass}>
            Services
          </NavLink>
        </nav>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 outline-none sm:px-6 sm:py-10"
      >
        <Outlet />
      </main>

      <footer className="border-t bg-muted/40">
        <div className="mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6">
          <section aria-labelledby="business-hours-heading">
            <h2 id="business-hours-heading" className="text-sm font-semibold">
              Opening hours
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Hours appear here once the business adds them.
            </p>
          </section>
          <section aria-labelledby="business-contact-heading">
            <h2 id="business-contact-heading" className="text-sm font-semibold">
              Contact
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Address and phone appear here once the business adds them.
            </p>
          </section>
        </div>
        <p className="mx-auto max-w-3xl px-4 pb-6 text-xs text-muted-foreground sm:px-6">
          Bookings powered by Schedora
        </p>
      </footer>
    </div>
  )
}
