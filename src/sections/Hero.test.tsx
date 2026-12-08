import { render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LocaleProvider } from '../i18n/LocaleContext'
import Hero from './Hero'

// El trozo diferido del cristal no llega: red caída o despliegue nuevo.
vi.mock('./HeroGlassPlate', () => {
  throw new Error('Failed to fetch dynamically imported module')
})

describe('Hero', () => {
  beforeEach(() => {
    // Escritorio (pide el cristal) y movimiento reducido (jsdom no tiene IntersectionObserver).
    vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('keeps the page and the CSS plate when the glass chunk fails to load', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { container } = render(
      <LocaleProvider>
        <Hero />
      </LocaleProvider>,
    )

    await waitFor(() => expect(consoleError).toHaveBeenCalled())

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(container.querySelector('.hero__plate--css')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(6)
  })
})
