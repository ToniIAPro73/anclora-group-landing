import type { ReactNode } from 'react'
import { GlassCard } from '../components/liquid-glass/glass-card'
import type { GlassOptics } from '../components/liquid-glass/glass-layer'
import { resetPointer, trackPointer } from '../lib/pointerLight'
import '../styles/glass.css'

// Cristal esmerilado de la placa de estado del Hero (PLAN.md v2, §2).
// Dispersión baja frente a SecureFlow: el arcoíris compite con la sobriedad de la marca.
const OPTICS: GlassOptics = {
  bendMode: 'bezel',
  refraction: 0.9,
  bendDepth: 0.55,
  bendCurve: 10,
  dispersion: 0.2,
  rimShine: 0.45,
  cursorLight: true,
  borderColor: '#E5E7EB',
  borderAlpha: 0.3,
  outlineColor: '#0A1F3D',
  outlineAlpha: 0.18,
  dark: { tintColor: '#0A1F3D', tint: 0.4 },
}

/** Se carga en diferido y solo desde 768 px (Hero.tsx). */
export default function HeroGlassPlate({ children }: { children: ReactNode }) {
  return (
    <GlassCard
      tint={0.4}
      blur={14}
      optics={OPTICS}
      className="hero__plate fx-card rounded-[14px]"
      onPointerMove={trackPointer}
      onPointerLeave={resetPointer}
    >
      <div className="fx-card__body">{children}</div>
    </GlassCard>
  )
}
