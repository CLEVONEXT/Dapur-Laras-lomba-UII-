import { ExternalLink, MapPin } from 'lucide-react'
import { mapInfo, brandConfig } from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'
import { SlideReveal } from '../animation/SlideReveal'

export function MapSection() {
  const { t, pick } = useLanguage()

  return (
    <section id="lokasi" className="section-padding relative overflow-hidden">
      <div className="site-container">
        <div className="grid overflow-hidden rounded-[1.8rem] border border-brown/15 bg-paper shadow-soft sm:rounded-[2.7rem] lg:grid-cols-[0.72fr_1.28fr]">
          <SlideReveal
            direction="left"
            distance={48}
            className="flex flex-col justify-between p-6 sm:p-9 lg:p-12"
          >
            <div>
              <p className="eyebrow">{t('map.eyebrow')}</p>
              <h2 className="editorial-title mt-4 max-w-[480px] !text-[clamp(2.8rem,5vw,5.2rem)]">
                {t('map.title')} <em>{t('map.titleAccent')}</em>
              </h2>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-terracotta/8 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.13em] text-terracotta">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {t('map.label')}
              </div>
              <div className="mt-5">
                <h3 className="font-display text-3xl leading-none">
                  {pick(mapInfo.title)}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-brown">
                  {pick(mapInfo.description)}
                </p>
              </div>
            </div>

            <a
              href={brandConfig.map.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-charcoal px-5 text-xs font-bold text-paper hover:bg-chili sm:w-fit"
            >
              {t('map.open')}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </SlideReveal>

          <SlideReveal direction="right" distance={48} delay={0.08}>
            <div className="relative h-full min-h-[360px] border-t border-brown/15 bg-sand lg:min-h-[540px] lg:border-l lg:border-t-0">
              <iframe
                title={t('map.iframeTitle')}
                src={brandConfig.map.embedUrl}
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0 grayscale-[12%] saturate-[0.85]"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-2xl border border-white/50 bg-paper/85 px-4 py-3 shadow-lift backdrop-blur-xl sm:bottom-6 sm:left-6">
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-terracotta">
                  {t('map.label')}
                </p>
                <p className="mt-0.5 font-display text-xl leading-none">{t('map.titleLabel')}</p>
              </div>
            </div>
          </SlideReveal>
        </div>
      </div>
    </section>
  )
}
