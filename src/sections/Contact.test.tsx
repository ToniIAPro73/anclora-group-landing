import { render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LocaleProvider } from '../i18n/LocaleContext'
import Contact from './Contact'

// El trozo diferido del cristal no llega: el contacto no puede desaparecer.
vi.mock('./ContactGlass', () => {
  throw new Error('Failed to fetch dynamically imported module')
})

describe('Contact', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('keeps the contact call to action when the glass chunk fails to load', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { container } = render(
      <LocaleProvider>
        <Contact />
      </LocaleProvider>,
    )

    await waitFor(() => expect(consoleError).toHaveBeenCalled())

    expect(container.querySelector('.contact-card--css')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /contactar/i })).toHaveAttribute('href', expect.stringMatching(/^mailto:/))
  })
})
