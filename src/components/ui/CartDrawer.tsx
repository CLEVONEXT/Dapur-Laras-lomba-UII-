import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import {
  brandConfig,
  buildWhatsAppUrl,
  formatRupiah,
  type SambalProduct,
} from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'

export interface CartItem {
  sambal: SambalProduct
  quantity: number
}

interface CartDrawerProps {
  isOpen: boolean
  items: CartItem[]
  onClose: () => void
  onQuantityChange: (id: string, quantity: number) => void
  onRemove: (id: string) => void
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onQuantityChange,
  onRemove,
}: CartDrawerProps) {
  const { t, pick } = useLanguage()

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const subtotal =
    items.length > 0 && items.every((item) => item.sambal.price !== null)
      ? items.reduce(
          (total, item) => total + (item.sambal.price ?? 0) * item.quantity,
          0,
        )
      : null
  const checkoutMessage = [
    t('whatsapp.cartIntro'),
    ...items.map(({ sambal, quantity }) => {
      const lineTotal = sambal.price === null ? null : sambal.price * quantity
      return `- ${pick(sambal.name)} x${quantity}${
        lineTotal === null ? '' : ` — ${formatRupiah(lineTotal)}`
      }`
    }),
    ...(subtotal === null ? [] : [`${t('cart.total')}: ${formatRupiah(subtotal)}`]),
    t('whatsapp.cartOutro'),
  ].join('\n')
  const whatsappUrl = items.length > 0 ? buildWhatsAppUrl(checkoutMessage) : null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-charcoal/65 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-brown/15 bg-paper shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-brown/15 px-5 py-5 sm:px-7">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-terracotta">
                  {t('cart.eyebrow')}
                </p>
                <h2 id="cart-title" className="mt-1 font-display text-3xl leading-none">
                  {t('cart.title')}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('cart.close')}
                className="grid h-10 w-10 place-items-center rounded-full border border-brown/15 hover:bg-sand"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {items.length === 0 ? (
                <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-sand">
                    <ShoppingBag className="h-5 w-5 text-terracotta" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl">{t('cart.emptyTitle')}</h3>
                  <p className="mb-6 mt-2 max-w-xs text-sm leading-6 text-brown">
                    {t('cart.emptyBody')}
                  </p>
                  <button type="button" onClick={onClose} className="brand-button">
                    {t('cart.browse')}
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-brown/15">
                  {items.map(({ sambal, quantity }) => (
                    <li key={sambal.id} className="flex gap-4 py-5 first:pt-0">
                      <div className="jar-stage h-24 w-20 shrink-0">
                        <img
                          src={sambal.jarImage}
                          alt={pick(sambal.name)}
                          className="jar-image h-full w-full"
                          style={
                            sambal.id === 'sambal-matah'
                              ? { transform: 'translateX(-24px) scale(1.4, 1.2)' }
                              : undefined
                          }
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between gap-3">
                          <div>
                            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-terracotta">
                              {pick(sambal.origin)}
                            </p>
                            <h3 className="mt-1 font-display text-xl leading-none">
                              {pick(sambal.name)}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(sambal.id)}
                            aria-label={`${t('cart.remove')} ${pick(sambal.name)}`}
                            className="grid h-8 w-8 place-items-center text-brown/55 hover:text-chili"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-brown/20">
                            <button
                              type="button"
                              onClick={() => onQuantityChange(sambal.id, quantity - 1)}
                              aria-label={`${t('product.minus')} ${pick(sambal.name)}`}
                              className="grid h-8 w-8 place-items-center"
                            >
                              <Minus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center text-xs font-bold">{quantity}</span>
                            <button
                              type="button"
                              onClick={() => onQuantityChange(sambal.id, quantity + 1)}
                              aria-label={`${t('product.plus')} ${pick(sambal.name)}`}
                              className="grid h-8 w-8 place-items-center"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                          <p className="max-w-[9rem] text-right text-xs font-bold leading-tight">
                            {sambal.price === null
                              ? t('product.priceOnRequest')
                              : formatRupiah(sambal.price * quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-brown/15 bg-sand/40 px-5 py-5 sm:px-7">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm text-brown">{t('cart.subtotal')}</span>
                  <strong className="max-w-[13rem] text-right text-xs font-semibold">
                    {subtotal === null ? t('product.priceOnRequest') : formatRupiah(subtotal)}
                  </strong>
                </div>
                <p className="mb-4 text-[10px] leading-4 text-brown/70">{t('cart.priceNote')}</p>
                {!whatsappUrl && (
                  <p className="mb-4 text-[10px] leading-4 text-brown/70">
                    {t('cart.instagramNote')}
                  </p>
                )}
                <a
                  href={whatsappUrl ?? brandConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-button w-full"
                >
                  {whatsappUrl ? t('cart.checkout') : t('cart.checkoutInstagram')}
                </a>
              </footer>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
