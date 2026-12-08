import type { Product } from '../data/products'
import { ecosystemLines } from '../data/ecosystem'
import { useLocale } from '../i18n/useLocale'
import { resetPointer, trackPointer } from '../lib/pointerLight'

interface ProductCardProps {
  product: Product
  ctaLabel?: string
  /** 'card' (panel independiente) o 'cell' (celda plana dentro del chasis
      de productos, sin borde ni sombra propios). */
  variant?: 'card' | 'cell'
  /** Número de serie de la celda dentro del chasis. */
  serial?: number
}

export default function ProductCard({ product, ctaLabel, variant = 'card', serial }: ProductCardProps) {
  const { t } = useLocale()
  const line = ecosystemLines.find((candidate) => candidate.id === product.lineId)
  const lineCopy = line ? t.ecosystem.lines[line.id] : undefined
  const productCopy = t.products.items[product.id]
  const description = productCopy?.description ?? product.description
  const status = productCopy?.status ?? product.status

  return (
    <article
      className={variant === 'cell' ? 'product-card product-card--cell fx-card fx-card--quiet' : 'product-card'}
      onPointerMove={variant === 'cell' ? trackPointer : undefined}
      onPointerLeave={variant === 'cell' ? resetPointer : undefined}
    >
      {serial !== undefined && (
        // El número ya no va en ::before: lo usa el bisel de .fx-card.
        <span className="product-card__serial mono" aria-hidden="true">
          {String(serial).padStart(2, '0')}
        </span>
      )}
      <div className="product-card__head">
        {line && <p className="product-card__category mono">{lineCopy?.name ?? line.name}</p>}
        {status && (
          <p className="product-card__status mono">
            <span className="product-card__status-dot" aria-hidden="true" />
            {status}
          </p>
        )}
      </div>
      <div className="product-card__body">
        <h3>{product.name}</h3>
        <p>{description}</p>
      </div>
      {ctaLabel &&
        // Canonical status (product.status, not the translated copy) gates
        // the CTA: a paused product never renders as a clickable, "open me
        // now" link — the URL is still resolved and kept on the data object
        // (see getTalentUrl), just not exposed as an active affordance.
        (product.status === 'en pausa' ? (
          <span className="product-card__cta product-card__cta--disabled" aria-disabled="true">
            {status}
          </span>
        ) : product.productUrl ? (
          <a
            className="product-card__cta"
            href={product.productUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ctaLabel}
          </a>
        ) : (
          <a className="product-card__cta" href="#contact">
            {ctaLabel}
          </a>
        ))}
    </article>
  )
}
