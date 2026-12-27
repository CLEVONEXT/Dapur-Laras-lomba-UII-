import { Check } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { SlideReveal } from '../animation/SlideReveal'

export function StorySection() {
  const { t } = useLanguage()

  const points = [t('story.pointOne'), t('story.pointTwo'), t('story.pointThree')]

  return (
    <section id="cerita" className="section-padding relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-64 w-64 rotate-12 rounded-[48%_52%_38%_62%/58%_36%_64%_42%] border border-chili/15"
      />
      <div className="site-container relative">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <SlideReveal direction="left" distance={54} className="relative order-2 lg:order-1">
            <div className="relative ml-auto max-w-[560px]">
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem_2rem_5rem_2rem] bg-sand shadow-soft sm:rounded-[3rem_3rem_7rem_3rem]">
                <img
                  src="/images/story-nusantara.jpg"
                  alt={t('story.imageAlt')}
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="absolute -left-3 bottom-8 max-w-[230px] rounded-[1.25rem] border border-white/50 bg-paper/82 p-4 shadow-lift backdrop-blur-xl sm:-left-10 sm:p-5">
                <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-terracotta">
                  {t('story.recognition')}
                </p>
                <p className="mt-2 font-display text-[1.3rem] leading-[1.02] sm:text-2xl">
                  “{t('story.pull')}”
                </p>
              </div>

              <div className="absolute -right-2 -top-8 grid h-20 w-20 place-items-center rounded-full border border-brown/20 bg-ivory shadow-sm sm:-right-5 sm:h-24 sm:w-24">
                <img src="/logo.webp" alt="" className="h-12 w-12 object-contain sm:h-16 sm:w-16" />
              </div>
            </div>
          </SlideReveal>

          <SlideReveal direction="right" distance={54} delay={0.08} className="order-1 lg:order-2">
            <p className="eyebrow">{t('story.eyebrow')}</p>
            <h2 className="editorial-title mt-4 max-w-[670px]">
              {t('story.title')} <em>{t('story.titleAccent')}</em>
            </h2>
            <p className="mt-6 max-w-[590px] text-[15px] leading-8 text-brown">{t('story.body')}</p>

            <ul className="mt-8 space-y-3 border-y border-brown/15 py-6">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm font-semibold text-charcoal"
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-chili/10 text-chili">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-md font-display text-xl italic leading-snug text-terracotta">
              {t('story.caption')}
            </p>
          </SlideReveal>
        </div>
      </div>
    </section>
  )
}
