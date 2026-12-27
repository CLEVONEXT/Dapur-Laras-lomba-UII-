import { Bike, Box, MessageCircle, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { SlideReveal } from '../animation/SlideReveal'

export function WhySection() {
  const { t } = useLanguage()

  const pillars = [
    {
      icon: PackageCheck,
      title: t('values.packagingTitle'),
      body: t('values.packagingBody'),
    },
    {
      icon: ShieldCheck,
      title: t('values.protectionTitle'),
      body: t('values.protectionBody'),
    },
    {
      icon: Sparkles,
      title: t('values.careTitle'),
      body: t('values.careBody'),
    },
    {
      icon: Box,
      title: t('values.flavorTitle'),
      body: t('values.flavorBody'),
    },
    {
      icon: MessageCircle,
      title: t('values.orderingTitle'),
      body: t('values.orderingBody'),
    },
  ]

  return (
    <section id="keunggulan" className="section-padding relative overflow-hidden bg-sand/45">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SlideReveal direction="left" distance={48}>
            <p className="eyebrow">{t('values.eyebrow')}</p>
            <h2 className="editorial-title mt-4 max-w-[520px]">
              {t('values.title')} <em>{t('values.titleAccent')}</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-brown">{t('values.description')}</p>

            <div className="relative mt-10 overflow-hidden rounded-[1.8rem] bg-charcoal p-6 text-paper sm:rounded-[2.4rem] sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-chili/35 blur-3xl"
              />
              <div className="relative">
                <div className="mb-7 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5">
                  <Bike className="h-5 w-5 text-[#e2b578]" aria-hidden="true" />
                </div>
                <p className="max-w-sm font-display text-[1.85rem] italic leading-[1.08] text-paper">
                  “{t('values.note')}”
                </p>
                <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
                  <img src="/logo.webp" alt="" className="h-9 w-9 object-contain" />
                  <div>
                    <p className="text-sm font-bold">Dapur Laras</p>
                    <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-paper/50">
                      {t('brand.tagline')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SlideReveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon
              const isFeatured = index === 0
              return (
                <SlideReveal
                  key={pillar.title}
                  direction={index % 2 === 0 ? 'right' : 'left'}
                  distance={40}
                  delay={index * 0.05}
                  parallax={false}
                  className={`${isFeatured ? 'sm:col-span-2' : ''} ${
                    index === pillars.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <article
                    className={`group relative h-full overflow-hidden rounded-[1.5rem] border border-brown/12 bg-paper p-5 sm:rounded-[2rem] sm:p-7 ${
                      isFeatured ? 'sm:p-8' : ''
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-terracotta/8 transition-transform duration-700 group-hover:scale-150"
                    />
                    <div className="relative flex items-start gap-4">
                      <div
                        className={`grid shrink-0 place-items-center rounded-full border border-brown/15 ${
                          isFeatured ? 'h-14 w-14' : 'h-11 w-11'
                        }`}
                      >
                        <Icon
                          className={`${isFeatured ? 'h-5 w-5' : 'h-4 w-4'} text-chili`}
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <h3
                          className={`font-display tracking-[-0.02em] text-charcoal ${
                            isFeatured ? 'text-3xl sm:text-4xl' : 'text-2xl'
                          }`}
                        >
                          {pillar.title}
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-6 text-brown">{pillar.body}</p>
                      </div>
                    </div>
                  </article>
                </SlideReveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
