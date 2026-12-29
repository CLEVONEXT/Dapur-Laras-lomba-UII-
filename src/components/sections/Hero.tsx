import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, Leaf } from 'lucide-react'
import { menuProducts, localizedProduct } from '../../data/kedaiMamaLia'
import { useLanguage } from '../../i18n/LanguageContext'
import WoodBackdrop from '../showcase/WoodBackdrop'

const heroProduct = menuProducts[1] // Rujak Cingur — signature Jawa Timur
const EASE = [0.22, 1, 0.36, 1] as const

const heroCrop = heroProduct.crop
const cropStyle = {
  left: `${(-heroCrop.x / heroCrop.w) * 100}%`,
  top: `${(-heroCrop.y / heroCrop.h) * 100}%`,
  width: `${100 / heroCrop.w}%`,
  height: `${100 / heroCrop.h}%`,
}
const heroAspect = (heroCrop.w * 1414) / (heroCrop.h * 2000)

export default function Hero() {
  const reduced = useReducedMotion()
  const { language, t } = useLanguage()
  const [artMissing, setArtMissing] = useState(false)
  const copy = localizedProduct(heroProduct, language)

  return (
    <section
      id="beranda"
      className="relative overflow-hidden pb-16 pt-[5.6rem] sm:pt-[6.4rem] lg:flex lg:min-h-[880px] lg:items-center lg:pb-20 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[14vw] top-20 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(196,154,86,.26),rgba(188,90,55,.1)_42%,transparent_70%)]"
      />
      <div className="site-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <div className="relative z-20 lg:pr-6">
            <motion.p
              initial={reduced ? false : { opacity: 0, x: -22 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: reduced ? 0 : 0.15, ease: EASE }}
              className="eyebrow"
            >
              {t('hero.eyebrow')}
            </motion.p>

            <motion.h1
              initial={reduced ? false : { opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.95, delay: reduced ? 0 : 0.28, ease: EASE }}
              className="mt-6 max-w-[13ch] font-display text-[clamp(3.4rem,8vw,6.6rem)] leading-[0.93] tracking-[-0.045em] text-charcoal"
            >
              {t('hero.titleLead')} <em className="italic text-chili">{t('hero.titleAccent')}</em>
            </motion.h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: reduced ? 0 : 0.4, ease: EASE }}
              className="mt-7 max-w-[48ch] text-[0.95rem] leading-7 text-brown"
            >
              {t('hero.intro')}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: reduced ? 0 : 0.52, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#menu"
                className="brand-button"
              >
                {t('hero.cta')}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#cerita" className="ghost-button">
                {t('hero.secondary')}
              </a>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: reduced ? 0 : 0.65 }}
              className="mt-11 grid max-w-[440px] grid-cols-2 gap-x-6 gap-y-3 border-t border-charcoal/12 pt-6"
            >
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brown/80">
                <span className="block font-display text-2xl font-semibold normal-case tracking-normal text-chili">
                  05
                </span>
                {t('hero.menuCountLabel')}
              </p>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brown/80">
                <span className="block font-display text-2xl font-semibold normal-case tracking-normal text-chili">
                  05
                </span>
                {t('hero.drinkCountLabel')}
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: reduced ? 0 : 0.3, ease: EASE }}
            className="relative"
          >
            <div className="grain relative aspect-[4/5] max-h-[680px] overflow-hidden rounded-[1.8rem] border border-charcoal/12 shadow-[0_40px_100px_-46px_rgb(36_28_24/55%)] sm:rounded-[2.4rem]">
              <WoodBackdrop product={heroProduct} priority />
              <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-espresso/78 via-transparent to-espresso/24" />
              {!artMissing && (
                <div className="km-hero__media pointer-events-none absolute inset-x-[7%] bottom-[16%] top-[9%] z-[3] flex items-center justify-center overflow-hidden">
                  <div
                    className="km-hero__frame relative overflow-hidden"
                    style={{ ['--ar' as string]: heroAspect }}
                  >
                    <div className="km-crop-slot" style={cropStyle}>
                      <img
                        src={heroProduct.image}
                        alt={heroProduct.name}
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        onError={() => setArtMissing(true)}
                        className="km-food object-contain"
                      />
                    </div>
                  </div>
                </div>
              )}
              <div className="absolute inset-x-5 bottom-5 z-[4] flex items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ivory/72">
                    {copy.origin}
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-semibold leading-none text-ivory sm:text-4xl">
                    {heroProduct.name}
                  </h2>
                </div>
                <span className="hidden items-center gap-1.5 rounded-full border border-ivory/26 px-3 py-1.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-ivory/76 sm:inline-flex">
                  <Leaf className="h-3 w-3 text-gold" aria-hidden="true" />
                  {t('hero.imageTag')}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}