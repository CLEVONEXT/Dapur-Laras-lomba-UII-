import { Fragment, useState } from 'react'
import { X, ArrowLeft, ArrowRight, MapPin, UtensilsCrossed } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { localizedProduct, type MenuProduct } from '../../data/kedaiMamaLia'
import { useLanguage } from '../../i18n/LanguageContext'
import WoodBackdrop from './WoodBackdrop'

interface ProductDetailProps {
  product: MenuProduct | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const

const cropAspect = (crop: MenuProduct['crop']) => (crop.w * 1414) / (crop.h * 2000)

const cropStyle = (crop: MenuProduct['crop']) => ({
  left: `${(-crop.x / crop.w) * 100}%`,
  top: `${(-crop.y / crop.h) * 100}%`,
  width: `${100 / crop.w}%`,
  height: `${100 / crop.h}%`,
})

export default function ProductDetail({ product, onClose, onPrev, onNext }: ProductDetailProps) {
  const { language, t } = useLanguage()
  const [artMissing, setArtMissing] = useState(false)
  const copy = product ? localizedProduct(product, language) : null

  return (
    <AnimatePresence>
      {product && copy && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${t('showcase.detailClose')} — ${product.name}`}
        >
          <button
            type="button"
            aria-label={t('showcase.detailBackdropClose')}
            onClick={onClose}
            className="absolute inset-0 bg-espresso/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.42, ease: EASE }}
            className="relative z-10 grid max-h-[92svh] w-full max-w-[1040px] overflow-hidden rounded-t-[1.8rem] border border-ivory/12 bg-cocoa text-ivory shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] sm:rounded-[1.9rem] md:grid-cols-[1.08fr_0.92fr]"
          >
            <div className="km-detail__art grain relative isolate overflow-hidden">
              <WoodBackdrop product={product} dim />
              <div className="km-detail__shade" aria-hidden="true" />
              <AnimatePresence mode="wait" onExitComplete={() => setArtMissing(false)}>
                <Fragment key={product.id}>
                  {!artMissing && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="km-detail__media"
                    >
                      <div
                        className="km-detail__frame"
                        style={{ ['--ar' as string]: cropAspect(product.crop) }}
                      >
                        <div className="km-crop-slot" style={cropStyle(product.crop)}>
                          <img
                            src={product.image}
                            alt={product.name}
                            draggable="false"
                            decoding="async"
                            onError={() => setArtMissing(true)}
                            className="km-detail__food"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </Fragment>
              </AnimatePresence>
              <span className="absolute left-5 top-5 z-10 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ivory/75 sm:left-7 sm:top-7">
                {product.category === 'makanan' ? t('showcase.makanan') : t('showcase.minuman')}
                {copy.origin ? ` · ${copy.origin}` : ''}
              </span>
            </div>

            <div className="relative z-10 flex max-h-[58svh] flex-col overflow-y-auto p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 md:max-h-[92svh] lg:p-10">
              <button
                type="button"
                onClick={onClose}
                aria-label={t('showcase.detailClose')}
                className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-ivory/20 bg-cocoa/90 text-ivory/85 backdrop-blur-sm hover:border-ivory/50 hover:text-ivory"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="pr-12 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-gold">
                {copy.origin ?? t('showcase.menuMinuman')}
              </p>
              <h2 className="mt-3 max-w-[92%] font-display text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[0.95] tracking-[-0.02em]">
                {product.name}
              </h2>
              <p className="mt-3 text-sm font-medium text-[#a9c0a1]">{copy.subtitle}</p>
              <p className="mt-5 max-w-[42ch] text-sm leading-7 text-ivory/72">{copy.description}</p>
              <p className="mt-3 max-w-[42ch] text-sm leading-7 text-ivory/58">{copy.detail}</p>

              <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 border-y border-ivory/12 py-5">
                <div>
                  <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ivory/45">
                    {t('showcase.flavourLabel')}
                  </span>
                  <span className="mt-1 block text-sm text-ivory/88">{copy.flavourNotes.join(' · ')}</span>
                </div>
                <div>
                  <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ivory/45">
                    {t('showcase.servingLabel')}
                  </span>
                  <span className="mt-1 block text-sm text-ivory/88">{copy.serving}</span>
                </div>
                <div>
                  <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ivory/45">
                    {t('showcase.categoryLabel')}
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-sm text-ivory/88">
                    <UtensilsCrossed className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    {product.category === 'makanan' ? t('showcase.makanan') : t('showcase.minuman')}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ivory/45">
                    {t('showcase.originLabel')}
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-sm text-ivory/88">
                    <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    {copy.origin ?? t('showcase.menuMinuman')}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label={t('showcase.previousShort')}
                  className="grid h-11 w-11 place-items-center rounded-full border border-ivory/18 text-ivory/80 hover:border-ivory/45 hover:text-ivory"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label={t('showcase.nextShort')}
                  className="grid h-11 w-11 place-items-center rounded-full border border-ivory/18 text-ivory/80 hover:border-ivory/45 hover:text-ivory"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="ml-auto font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ivory/40">
                  {t('showcase.detailHint')}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}