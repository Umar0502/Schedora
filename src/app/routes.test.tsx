import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { routes } from '@/app/routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return render(<RouterProvider router={router} />)
}

describe('route table', () => {
  it('renders the landing page at /', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: 'Marketing landing page' })).toBeInTheDocument()
  })

  it('lets static routes win over the business slug route', () => {
    renderAt('/login')
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.queryByText(/Business:/)).not.toBeInTheDocument()
  })

  it('renders dashboard routes', () => {
    renderAt('/dashboard/calendar')
    expect(screen.getByRole('heading', { name: 'Calendar' })).toBeInTheDocument()
  })

  it('treats an unknown first segment as a business slug', () => {
    renderAt('/demo-barbershop')
    expect(screen.getByRole('heading', { name: 'Public business page' })).toBeInTheDocument()
    expect(screen.getByText('Business: demo-barbershop')).toBeInTheDocument()
  })

  it('renders the booking flow for a business', () => {
    renderAt('/demo-barbershop/book')
    expect(screen.getByRole('heading', { name: 'Booking flow' })).toBeInTheDocument()
  })

  it('shows a not-found page for unmatched paths', () => {
    renderAt('/a/b/c/d')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })

  it('renders a hostile slug as plain text, not HTML', () => {
    const { container } = renderAt('/%3Cimg%20src%3Dx%3E')
    expect(screen.getByText('Business: <img src=x>')).toBeInTheDocument()
    expect(container.querySelector('img')).toBeNull()
  })

  it('navigates home through the in-app link', async () => {
    renderAt('/login')
    fireEvent.click(screen.getByRole('link', { name: 'Back to home' }))
    expect(
      await screen.findByRole('heading', { name: 'Marketing landing page' }),
    ).toBeInTheDocument()
  })
})
