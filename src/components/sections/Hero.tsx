import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight } from 'lucide-react'
import { menuProducts, type MenuProduct } from '../../data/kedaiMamaLia'
import { useLanguage } from '../../i18n/LanguageContext'

const EASE = [0.22, 1, 0.36, 1] as const
const TOTAL = menuProducts.length
const CENTER_DISH = menuProducts.find((item) => item.id === 'gado-gado') ?? menuProducts[0]

const cropStyle = (crop: MenuProduct['crop']) => ({
  left: `${(-crop.x / crop.w) * 100}%`,
  top: `${(-crop.y / crop.h) * 100}%`,
  width: `${100 / crop.w}%`,
  height: `${100 / crop.h}%`,
})

const cropAspect = (crop: MenuProduct['crop']) => (crop.w * 1414) / (crop.h * 2000)

interface HeroProps {
  onSelectProduct?: (productId: string) => void
}

export default function Hero({ onSelectProduct }: HeroProps) {
  const reduced = Boolean(useReducedMotion())
  const { t } = useLanguage()

  const handleSelect = (productId: string) => {
    onSelectProduct?.(productId)
    document.getElementById('menu')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-espresso pb-0 pt-[5.25rem] text-ivory sm:pt-[6.25rem] lg:flex lg:min-h-screen lg:items-center lg:pb-20 lg:pt-32"
    >
      {/* Uploaded warm bokeh cafe & wood table background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/hero-kedai-bg.jpg"
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center lg:object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/88 via-espresso/66 to-espresso/52 lg:bg-gradient-to-r lg:from-espresso/85 lg:via-espresso/58 lg:to-espresso/32" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-espresso/40" />
      </div>

      <div className="site-container relative z-10">
        <div className="mx-auto max-w-[560px] text-center lg:mx-0 lg:max-w-[600px] lg:text-left">
          <motion.p
            initial={reduced ? false : { opacity: 0, x: -22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: reduced ? 0 : 0.15, ease: EASE }}
            className="eyebrow justify-center text-center !text-[#e2b578] lg:justify-start lg:text-left"
          >
            {t('hero.eyebrow')}
          </motion.p>

          <motion.h1
            initial={reduced ? false : { opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.95, delay: reduced ? 0 : 0.28, ease: EASE }}
            className="mx-auto mt-4 max-w-[13ch] font-display text-[clamp(2.45rem,9vw,6.4rem)] leading-[0.95] tracking-[-0.04em] text-ivory sm:mt-6 sm:text-[clamp(3.2rem,7.2vw,6.4rem)] sm:leading-[0.93] lg:mx-0 lg:tracking-[-0.045em]"
          >
            {t('hero.titleLead')} <em className="italic text-[#e2b578]">{t('hero.titleAccent')}</em>
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: reduced ? 0 : 0.4, ease: EASE }}
            className="mx-auto mt-5 max-w-[44ch] text-[0.9rem] leading-7 text-ivory/84 sm:mt-7 sm:text-[0.95rem] lg:mx-0 lg:max-w-[46ch]"
          >
            {t('hero.intro')}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: reduced ? 0 : 0.52, ease: EASE }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:mt-9 sm:gap-3 lg:justify-start"
          >
            <a href="#menu" className="brand-button">
              {t('hero.cta')}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#cerita"
              className="ghost-button !border-ivory/35 !text-ivory hover:!border-ivory/75 hover:!bg-ivory/12 hover:!text-ivory"
            >
              {t('hero.secondary')}
            </a>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: reduced ? 0 : 0.65 }}
            className="mx-auto mt-8 grid max-w-[340px] grid-cols-2 gap-x-6 gap-y-3 border-t border-ivory/22 pt-5 sm:mt-11 sm:max-w-[420px] sm:pt-6 lg:mx-0"
          >
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ivory/78">
              <span className="block font-display text-2xl font-semibold normal-case tracking-normal text-[#e2b578]">
                05
              </span>
              {t('hero.menuCountLabel')}
            </p>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ivory/78">
              <span className="block font-display text-2xl font-semibold normal-case tracking-normal text-[#e2b578]">
                05
              </span>
              {t('hero.drinkCountLabel')}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Half-circle rotating platter anchored at the right edge (counter-clockwise) */}
      <div className="km-wheel-wrap" aria-label={t('showcase.rail')}>
        <div className={`km-wheel${reduced ? ' is-reduced' : ''}`}>
          {/* Wooden circular platter disc */}
          <div className="km-wheel__disc" aria-hidden="true">
            <img
              src="/background_kayu_01.png"
              alt=""
              loading="eager"
              fetchPriority="high"
              decoding="async"
              draggable="false"
            />
            <span className="km-wheel__scrim" />
          </div>

          {/* Subtle decorative orbit rings */}
          <span className="km-wheel__ring km-wheel__ring--outer" aria-hidden="true" />
          <span className="km-wheel__ring km-wheel__ring--inner" aria-hidden="true" />

          {/* Stationary centerpiece plated dish anchored at the exact middle */}
          <button
            type="button"
            onClick={() => handleSelect(CENTER_DISH.id)}
            aria-label={CENTER_DISH.name}
            title={CENTER_DISH.name}
            className="km-wheel__center"
          >
            <img
              src={`/km/public/menu/${CENTER_DISH.id}.webp`}
              alt={CENTER_DISH.name}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              draggable="false"
            />
          </button>

          {/* Counter-clockwise spinning track of all 10 products */}
          <div className="km-wheel__spinner">
            {menuProducts.map((item, i) => {
              const angle = (360 / TOTAL) * i
              return (
                <div
                  key={item.id}
                  className="km-wheel__spoke"
                  style={{ ['--angle' as string]: `${angle}deg` }}
                >
                  <button
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-label={item.name}
                    title={item.name}
                    className="km-wheel__item"
                  >
                    <span className="km-wheel__upright">
                      <span
                        className="km-wheel__frame"
                        style={{ ['--ar' as string]: cropAspect(item.crop) }}
                      >
                        <span className="km-crop-slot" style={cropStyle(item.crop)}>
                          <img
                            src={item.image}
                            alt={item.name}
                            loading={i < 5 ? 'eager' : 'lazy'}
                            decoding="async"
                            draggable="false"
                            className="km-wheel__img"
                          />
                        </span>
                      </span>
                    </span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
