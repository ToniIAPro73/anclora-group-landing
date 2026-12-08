import { lazy, Suspense, type ReactNode } from 'react'
import { useLocale } from '../i18n/useLocale'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { resetPointer, trackPointer } from '../lib/pointerLight'
import LazyBoundary from '../components/LazyBoundary'
import SectionBackground from '../components/SectionBackground'

// Cristal real solo desde 768 px y en diferido, como en el Hero.
const ContactGlass = lazy(() => import('./ContactGlass'))

/** Cierre en CSS: por debajo de 768 px, mientras llega el cristal o si no llega. */
function CssCard({ children }: { children: ReactNode }) {
  return (
    <div className="contact-card contact-card--css fx-card fx-tilt" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
      <div className="fx-card__body contact-card__body">{children}</div>
    </div>
  )
}

export default function Contact() {
  const { t } = useLocale()
  const revealRef = useRevealOnScroll<HTMLDivElement>()
  const glass = useMediaQuery('(min-width: 768px)')
  const mailto = `mailto:${t.contact.email}?subject=${encodeURIComponent(t.contact.subject)}`

  const content = (
    <>
      <h2>{t.contact.title}</h2>
      <p>{t.contact.body}</p>
      <p className="contact__email mono">{t.contact.email}</p>
      <div className="contact__cta">
        <a href={mailto} className="btn btn-primary">
          {t.contact.cta}
        </a>
      </div>
    </>
  )

  return (
    <section id="contact" className="section has-section-bg">
      <SectionBackground name="contacto" />
      <div ref={revealRef} className="container contact is-reveal-group">
        {glass ? (
          <LazyBoundary fallback={<CssCard>{content}</CssCard>}>
            <Suspense fallback={<CssCard>{content}</CssCard>}>
              <ContactGlass>{content}</ContactGlass>
            </Suspense>
          </LazyBoundary>
        ) : (
          <CssCard>{content}</CssCard>
        )}
      </div>
    </section>
  )
}
