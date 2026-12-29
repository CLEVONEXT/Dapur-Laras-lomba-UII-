import type { MenuProduct } from '../../data/kedaiMamaLia'

interface WoodBackdropProps {
  product: Pick<MenuProduct, 'woodBg' | 'accent'>
  /** Extra darkening for the modal art panel */
  dim?: boolean
  /** Load eagerly for above-the-fold hero imagery */
  priority?: boolean
  className?: string
}

/**
 * Stage backdrop built from the supplied wooden backgrounds
 * (public/background_kayu_01…10.png), one per product, with a soft
 * warm scrim so the food and copy stay legible over the grain.
 */
export default function WoodBackdrop({ product, dim = false, priority = false, className = '' }: WoodBackdropProps) {
  return (
    <div className={`km-wood ${className}`} aria-hidden="true">
      <img
        src={product.woodBg}
        alt=""
        draggable="false"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className="km-wood__img"
      />
      <div className="km-wood__scrim" />
      <div className="km-wood__vignette" />
      <div className="km-wood__tint" style={{ background: `radial-gradient(circle at 50% 45%, ${product.accent}33, transparent 62%)` }} />
      {dim && <div className="km-wood__dim" />}
    </div>
  )
}