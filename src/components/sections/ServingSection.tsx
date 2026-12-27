import { ArrowUpRight, Utensils } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { SlideReveal } from '../animation/SlideReveal'

export function ServingSection() {
  const { t } = useLanguage()

  const moments = [
    {
      className: 'lg:col-span-5',
      image: '/images/story-nusantara.jpg',
      tag: t('serving.breakfastTag'),
      title: t('serving.breakfastTitle'),
      body: t('serving.breakfastBody'),
    },
    {
      className: 'lg:col-span-4 lg:mt-16',
      image: '/images/sambal-roa.jpg',
      tag: t('serving.dinnerTag'),
      title: t('serving.dinnerTitle'),
      body: t('serving.dinnerBody'),
    },
    {
      className: 'lg:col-span-3',
      image: '/images/gallery-jar.jpg',
      tag: t('serving.sharingTag'),
      title: t('serving.sharingTitle'),
      body: t('serving.sharingBody'),
    },
  ]

  return (
    <section className="section-padding relative overflow-hidden bg-paper">
      <div className="site-container">
        <div className="grid gap-8 border-b border-brown/15 pb-10 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <SlideReveal direction="left" distance={46} parallax={false}>
            <p className="eyebrow">{t('serving.eyebrow')}</p>
            <h2 className="editorial-title mt-4 max-w-[760px]">
              {t('serving.title')} <em>{t('serving.titleAccent')}</em>
            </h2>
          </SlideReveal>
          <SlideReveal
            direction="right"
            distance={38}
            delay={0.08}
            className="lg:justify-self-end"
          >
            <p className="max-w-md text-sm leading-7 text-brown">{t('serving.description')}</p>
          </SlideReveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {moments.map((moment, index) => (
            <SlideReveal
              key={moment.title}
              direction={index % 2 === 0 ? 'up' : 'right'}
              distance={46}
              delay={index * 0.08}
              className={`${moment.className} h-full`}
            >
              <article className="group h-full">
                <div className="relative h-[320px] overflow-hidden rounded-[1.5rem] bg-sand sm:h-[430px] sm:rounded-[2rem]">
                  <img
                    src={moment.image}
                    alt=""
                    className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/25 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.13em] text-paper backdrop-blur-md">
                    <Utensils className="h-3 w-3" aria-hidden="true" />
                    {moment.tag}
                  </span>
                  <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                    <div className="rounded-[1.1rem] border border-white/30 bg-paper/76 p-4 text-charcoal shadow-lift backdrop-blur-xl sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-[1.75rem] leading-none sm:text-[2rem]">
                          {moment.title}
                        </h3>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-terracotta"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2 text-xs leading-5 text-brown">{moment.body}</p>
                    </div>
                  </div>
                </div>
              </article>
            </SlideReveal>
          ))}
        </div>

        <SlideReveal direction="right" distance={30} delay={0.1} parallax={false}>
          <p className="mt-8 max-w-2xl font-display text-2xl italic leading-tight text-terracotta sm:text-3xl">
            {t('serving.quote')}
          </p>
        </SlideReveal>
      </div>
    </section>
  )
}
