import type { ReactNode } from 'react'
import { GlassCard } from '../components/liquid-glass/glass-card'
import type { GlassOptics } from '../components/liquid-glass/glass-layer'
import { resetPointer, trackPointer } from '../lib/pointerLight'
import '../styles/glass.css'

// Cristal lente del cierre de Contacto (PLAN.md, §5): poco desenfoque para que
// la red de nodos del fondo se vea doblarse en el borde.
const OPTICS: GlassOptics = {
  bendMode: 'bezel',
  refraction: 1.5,
  bendDepth: 0.23,
  dispersion: 0.3,
  caustic: 0.4,
  rimShine: 0.55,
  cursorLight: true,
  borderColor: '#E5E7EB',
  borderAlpha: 0.3,
  outlineColor: '#0A1F3D',
  outlineAlpha: 0.18,
  dark: { tintColor: '#0A1F3D', tint: 0.34 },
}

/** Se carga en diferido y solo desde 768 px (Contact.tsx). */
export default function ContactGlass({ children }: { children: ReactNode }) {
  return (
    <GlassCard
      tint={0.34}
      blur={4}
      optics={OPTICS}
      className="contact-card fx-card fx-tilt rounded-[14px]"
      onPointerMove={trackPointer}
      onPointerLeave={resetPointer}
    >
      <div className="fx-card__body contact-card__body">{children}</div>
    </GlassCard>
  )
}
