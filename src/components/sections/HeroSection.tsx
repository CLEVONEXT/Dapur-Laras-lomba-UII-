import { ArrowDownRight, ArrowUpRight, Pin } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'

export function HeroSection() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 64])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -28])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.04])
  const copyX = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -20])
  const artX = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 24])
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section
      ref={sectionRef}
      id="beranda"
      className="noise-surface relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:min-h-[860px] lg:pb-20 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18vw] top-20 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(196,154,86,.26),rgba(188,90,55,.1)_42%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-[30rem] h-72 w-72 rotate-12 rounded-[42%_58%_68%_32%/40%_44%_56%_60%] border border-terracotta/20"
      />

      <div className="site-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
          <motion.div style={{ y: copyY, x: copyX }} className="relative z-20 lg:pr-8">
            <motion.p
              initial={reduced ? false : { opacity: 0, x: -22 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: reduced ? 0 : 0.2, ease }}
              className="eyebrow mb-7"
            >
              {t('hero.eyebrow')}
            </motion.p>

            <motion.h1
              initial={reduced ? false : { opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.95, delay: reduced ? 0 : 0.3, ease }}
              className="editorial-title max-w-[760px] text-charcoal"
            >
              <span className="block">{t('hero.titleLead')}</span>
              <em className="block lg:ml-[0.42em]">{t('hero.titleAccent')}</em>
              <span className="mt-2 block max-w-[640px] font-sans text-[clamp(1.1rem,2.2vw,1.65rem)] font-medium leading-tight tracking-[-0.04em] text-brown lg:ml-[0.36em]">
                {t('hero.titleTail')}
              </span>
            </motion.h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: reduced ? 0 : 0.48, ease }}
              className="mt-7 max-w-[520px] text-sm leading-7 text-brown sm:text-[15px]"
            >
              {t('hero.intro')}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: reduced ? 0 : 0.6, ease }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <a href="#koleksi" className="brand-button">
                {t('hero.cta')}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#cerita" className="ghost-button">
                {t('hero.secondary')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: reduced ? 0 : 0.78, ease }}
              className="mt-11 flex max-w-[520px] items-start gap-4 border-t border-brown/20 pt-5"
            >
              <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-brown/25 font-mono text-[9px] text-brown">
                <Pin className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg leading-tight text-charcoal sm:text-xl">
                  “{t('hero.quote')}”
                </p>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-brown/70">
                  {t('hero.quoteLabel')}
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: imageY, x: artX }}
            className="relative mx-auto w-full max-w-[640px] lg:-mr-4"
          >
            <motion.figure
              initial={reduced ? false : { opacity: 0, x: 42 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: reduced ? 0 : 0.25, ease }}
              className="relative"
            >
              <div className="grid grid-cols-[0.72fr_1fr] gap-3 sm:gap-4">
                <div className="relative mt-10 sm:mt-20">
                  <div className="aspect-[3/4] overflow-hidden rounded-[1.4rem] bg-sand shadow-lift sm:rounded-[2rem]">
                    <motion.img
                      style={{ scale: imageScale }}
                      src="/images/story-nusantara.jpg"
                      alt={t('story.imageAlt')}
                      className="h-full w-full object-cover object-center"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </div>
                  <div className="absolute -bottom-5 -left-4 hidden w-44 sm:block">
                    <div className="rounded-2xl border border-brown/15 bg-chili p-4 text-paper shadow-lift">
                      <p className="font-display text-[1.15rem] leading-[0.95]">
                        {t('hero.cardCaption')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="jar-stage aspect-[4/5] p-2 sm:p-5">
                    <img
                      src="/3d/botol-bajak.webp"
                      alt="Sambal Bajak Dapur Laras"
                      className="jar-image h-full w-full rotate-[3deg] transition-transform duration-700"
                      loading="eager"
                    />
                    <span
                      className="pointer-events-none absolute inset-x-8 bottom-4 h-7 rounded-[50%] bg-charcoal/12 blur-lg"
                      aria-hidden="true"
                    />
                    <span className="pointer-events-none absolute left-1/2 top-3 hidden -translate-x-1/2 rounded-full border border-brown/15 bg-paper/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-brown backdrop-blur-md sm:block">
                      {t('hero.eyebrow')}
                    </span>
                  </div>



                  <div className="absolute right-0 -top-5 2xl:-right-6">
                    <div className="organic-blob bg-paper px-4 py-4 text-center shadow-lift sm:px-5 sm:py-5">
                      <img src="/logo.webp" alt="" className="mx-auto h-10 w-10 object-contain sm:h-12 sm:w-12" />
                    </div>
                  </div>
                </div>
              </div>

              <figcaption className="mt-5 flex items-center justify-between gap-4 pl-[24%] font-mono text-[9px] uppercase tracking-[0.15em] text-brown/65">
                <span>{t('hero.origin')}</span>
                <span>{t('hero.scroll')} ↓</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
