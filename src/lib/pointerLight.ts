import type { PointerEvent } from 'react'

const reducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Lleva el foco de .fx-card (--mx, --my) a la posición del puntero; en
    .fx-tilt, además la inclina hasta 2 grados (--rx, --ry). */
export function trackPointer(event: PointerEvent<HTMLElement>) {
  if (reducedMotion()) return
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
  card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
  if (card.classList.contains('fx-tilt')) {
    card.style.setProperty('--rx', `${((0.5 - y) * 4).toFixed(2)}deg`)
    card.style.setProperty('--ry', `${((x - 0.5) * 4).toFixed(2)}deg`)
  }
}

/** Devuelve el foco a su posición de reposo. */
export function resetPointer(event: PointerEvent<HTMLElement>) {
  for (const name of ['--mx', '--my', '--rx', '--ry']) event.currentTarget.style.removeProperty(name)
}
