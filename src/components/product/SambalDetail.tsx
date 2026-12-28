import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  AtSign,
  Check,
  MapPin,
  MessageCircle,
  Minus,
  Package,
  Plus,
  Scale,
  ShoppingBag,
  X,
} from 'lucide-react'
import {
  brandConfig,
  buildWhatsAppUrl,
  flavorTags,
  formatRupiah,
  type SambalProduct,
} from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'
import { HeatMeter } from '../ui/HeatMeter'
import { SpinnableJar } from './SpinnableJar'

interface SambalDetailProps {
  sambal: SambalProduct | null
  onClose: () => void
  onAddToCart: (sambal: SambalProduct, quantity: number) => void
}

export function SambalDetail({ sambal, onClose, onAddToCart }: SambalDetailProps) {
  const { language, t, pick } = useLanguage()
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (!sambal) return
    setQuantity(1)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [sambal, onClose])

  const whatsappUrl = sambal
    ? buildWhatsAppUrl(
        `${t('whatsapp.product')} ${pick(sambal.name)} (${quantity} ${t('cart.item')}).`,
      )
    : null

  return (
    <AnimatePresence>
      {sambal && (
        <motion.div
          key="sambal-detail-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-detail-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-charcoal/72 p-2 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.985 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative my-auto max-h-[95svh] w-full max-w-[1040px] overflow-y-auto rounded-[1.6rem] border border-white/45 bg-paper text-charcoal shadow-2xl sm:max-h-[92vh] sm:rounded-[2.2rem]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t('product.close')}
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-brown/15 bg-paper/85 text-charcoal backdrop-blur-xl hover:bg-white sm:right-6 sm:top-6"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative lg:sticky lg:top-0 lg:self-start">
                <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full border border-brown/15 bg-paper/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.13em] text-brown backdrop-blur-md">
                  <MapPin className="h-3 w-3 text-chili" aria-hidden="true" />
                  {pick(sambal.origin)}
                </span>
                <SpinnableJar product={sambal} />
              </div>

              <div className="p-5 sm:p-8 lg:p-10">
                <p className="eyebrow">{pick(sambal.island)}</p>
                <h2
                  id="product-detail-title"
                  className="mt-3 font-display text-[clamp(2.8rem,6vw,4.6rem)] leading-[0.9] tracking-[-0.045em]"
                >
                  {pick(sambal.name)}
                </h2>
                <p className="mt-3 font-display text-xl italic leading-tight text-terracotta">
                  {pick(sambal.subtitle)}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-y border-brown/15 py-4">
                  <div className="rounded-full bg-sand/70 px-3 py-2">
                    <HeatMeter product={sambal} />
                  </div>
                  {sambal.flavorProfile.map((flavorId) => {
                    const flavor = flavorTags.find((entry) => entry.id === flavorId)
                    if (!flavor) return null
                    return (
                      <span
                        key={flavorId}
                        className="rounded-full border border-brown/15 px-3 py-1.5 text-[11px] font-semibold text-brown"
                      >
                        {language === 'id' ? flavor.label : flavor.labelEn}
                      </span>
                    )
                  })}
                </div>

                <div className="mt-7 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-[9px] uppercase tracking-[0.15em] text-terracotta">
                      {t('product.descriptionTitle')}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-charcoal/75">
                      {pick(sambal.description)}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[9px] uppercase tracking-[0.15em] text-terracotta">
                      {t('product.storyTitle')}
                    </h3>
                    <p className="mt-2 font-display text-[1.15rem] italic leading-[1.35] text-charcoal/85">
                      {pick(sambal.story)}
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-6 border-t border-brown/15 pt-6 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-[9px] uppercase tracking-[0.15em] text-terracotta">
                      {t('product.servingTitle')}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-charcoal/72">
                      {pick(sambal.serving)}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[9px] uppercase tracking-[0.15em] text-terracotta">
                      {t('product.benefitsTitle')}
                    </h3>
                    <ul className="mt-2 space-y-2">
                      {sambal.benefits.map((benefit, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-xs leading-5 text-charcoal/75"
                        >
                          <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-chili/10 text-chili">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          {language === 'id' ? benefit.id : benefit.en}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7">
                  <h3 className="font-mono text-[9px] uppercase tracking-[0.15em] text-terracotta">
                    {t('product.ingredients')}
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {sambal.ingredients.map((ingredient, index) => (
                      <li
                        key={index}
                        className="rounded-full bg-sand/65 px-3 py-1.5 text-[10px] font-medium text-charcoal/75"
                      >
                        {language === 'id' ? ingredient.id : ingredient.en}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 grid gap-3 rounded-2xl border border-brown/15 bg-ivory/70 p-4 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Package className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-brown/70">
                        {t('product.packagingLabel')}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-charcoal/80">
                        {pick(sambal.packaging)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Scale className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-brown/70">
                        {t('product.weightLabel')}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-charcoal/80">
                        {sambal.weight}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-brown/15 pt-5">
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-brown/70">
                        {t('product.priceLabel')}
                      </span>
                      <strong className="mt-1 block font-display text-3xl font-normal text-charcoal">
                        {sambal.price !== null
                          ? formatRupiah(sambal.price * quantity)
                          : t('product.priceOnRequest')}
                      </strong>
                      <span className="text-[10px] text-brown/60">{t('product.priceNote')}</span>
                    </div>

                    <div className="inline-flex items-center rounded-full border border-brown/20 bg-white/40">
                      <button
                        type="button"
                        onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                        aria-label={t('product.minus')}
                        className="grid h-10 w-10 place-items-center text-charcoal hover:text-chili"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold" aria-live="polite">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((current) => current + 1)}
                        aria-label={t('product.plus')}
                        className="grid h-10 w-10 place-items-center text-charcoal hover:text-chili"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => onAddToCart(sambal, quantity)}
                      className="brand-button flex-1"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      {t('product.add')}
                    </button>
                    <a
                      href={whatsappUrl ?? brandConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ghost-button flex-1"
                    >
                      {whatsappUrl ? (
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <AtSign className="h-4 w-4" aria-hidden="true" />
                      )}
                      {whatsappUrl ? t('product.order') : t('product.orderInstagram')}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
