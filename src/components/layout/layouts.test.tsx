import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { routes } from '@/app/routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return render(<RouterProvider router={router} />)
}

describe('dashboard shell', () => {
  it('shows the page title in the header and marks the active link', () => {
    renderAt('/dashboard/staff')
    expect(screen.getByRole('heading', { level: 1, name: 'Staff' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Staff' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Calendar' })).not.toHaveAttribute('aria-current')
  })

  it('marks Overview active on /dashboard', () => {
    renderAt('/dashboard')
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Calendar' })).not.toHaveAttribute('aria-current')
  })

  it('does not mark Overview active on other dashboard pages', () => {
    renderAt('/dashboard/calendar')
    expect(screen.getByRole('link', { name: 'Overview' })).not.toHaveAttribute('aria-current')
    expect(screen.getByRole('link', { name: 'Calendar' })).toHaveAttribute('aria-current', 'page')
  })

  it('has a main landmark, a skip link and a labelled navigation', () => {
    renderAt('/dashboard/settings')
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
      'href',
      '#main-content',
    )
    expect(screen.getByRole('navigation', { name: 'Dashboard' })).toBeInTheDocument()
  })

  it('opens the mobile menu and closes it after navigating', async () => {
    renderAt('/dashboard')
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }))

    const dialog = await screen.findByRole('dialog')
    fireEvent.click(within(dialog).getByRole('link', { name: 'Bookings' }))

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(screen.getByRole('heading', { level: 1, name: 'Bookings' })).toBeInTheDocument()
  })
})

describe('public booking shell', () => {
  it('shows the business header, page tabs and a Book now link', () => {
    renderAt('/demo-barbershop/services')
    expect(screen.getByText('Demo Barbershop')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current')
    expect(screen.getByRole('link', { name: 'Book now' })).toHaveAttribute(
      'href',
      '/demo-barbershop/book',
    )
  })

  it('hides Book now while the customer is already booking', () => {
    renderAt('/demo-barbershop/book')
    expect(screen.getByRole('heading', { name: 'Booking flow' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Book now' })).not.toBeInTheDocument()
  })

  it('has a main landmark and a business information area', () => {
    renderAt('/demo-barbershop')
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Opening hours' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument()
  })
})
