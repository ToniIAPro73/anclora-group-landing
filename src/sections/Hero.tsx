import { lazy, Suspense, type ReactNode } from 'react'
import { useLocale } from '../i18n/useLocale'
import { ecosystemLines } from '../data/ecosystem'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { navigateToSection } from '../navigation/scroll'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { resetPointer, trackPointer } from '../lib/pointerLight'
import LazyBoundary from '../components/LazyBoundary'

// Cristal real solo desde 768 px y en diferido (PLAN.md v2, D2 y D11).
const HeroGlassPlate = lazy(() => import('./HeroGlassPlate'))

/** Placa en CSS: por debajo de 768 px y mientras llega el cristal. */
function CssPlate({ children }: { children: ReactNode }) {
  return (
    <div className="hero__plate hero__plate--css fx-card" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
      <div className="fx-card__body">{children}</div>
    </div>
  )
}

export default function Hero() {
  const { t } = useLocale()
  const revealRef = useRevealOnScroll<HTMLDivElement>()
  const glass = useMediaQuery('(min-width: 768px)')

  const status = (
    <>
      <p className="hero__status-caption">{t.hero.instrumentCaption}</p>
      <ul className="hero__status-list">
        {ecosystemLines.map((line, index) => (
          <li key={line.id}>
            <span className="mono">{String(index + 1).padStart(2, '0')}</span>
            {t.ecosystem.lines[line.id]?.name ?? line.name}
          </li>
        ))}
      </ul>
    </>
  )

  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      {/* Velo inferior en un elemento real: el cristal no ve pseudo-elementos */}
      <div className="hero__veil" aria-hidden="true" />

      <div className="container hero__grid">
        <div ref={revealRef} className="hero__copy is-reveal-group">
          <p className="hero__eyebrow mono">{t.hero.eyebrow}</p>
          <h1>{t.hero.title}</h1>
          <p className="hero__tagline">{t.hero.tagline}</p>
          <p className="hero__subtitle">{t.hero.subtitle}</p>
          <div className="hero__actions">
            <a
              href="#ecosystem"
              className="btn btn-primary"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                navigateToSection('ecosystem', { updateHash: true })
              }}
            >
              {t.hero.ctaPrimary}
            </a>
            <a href="#contact" className="btn btn-secondary">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      <div className="hero__status container">
        {glass ? (
          <LazyBoundary fallback={<CssPlate>{status}</CssPlate>}>
            <Suspense fallback={<CssPlate>{status}</CssPlate>}>
              <HeroGlassPlate>{status}</HeroGlassPlate>
            </Suspense>
          </LazyBoundary>
        ) : (
          <CssPlate>{status}</CssPlate>
        )}
      </div>
    </section>
  )
}
