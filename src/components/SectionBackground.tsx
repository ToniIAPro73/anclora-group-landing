export type SectionBackgroundName = 'evidencia' | 'ecosistema' | 'productos' | 'fundador' | 'principios' | 'contacto'

/**
 * Fondo propio de la sección en un elemento real (no en ::before/::after), para
 * que el cristal pueda verlo. La sección necesita la clase `has-section-bg`.
 */
export default function SectionBackground({ name }: { name: SectionBackgroundName }) {
  return <div className={`section-bg section-bg--${name}`} aria-hidden="true" />
}
