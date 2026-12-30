import { Clock, ExternalLink, MapPin, MessageCircle } from 'lucide-react'
import { menuProducts, localizedProduct } from '../../data/kedaiMamaLia'
import { siteConfig, whatsappHref } from '../../data/siteConfig'
import { useLanguage } from '../../i18n/LanguageContext'
import { Tilt3DCard } from '../ui/Tilt3DCard'

export function StorySection() {
  const { language, t } = useLanguage()
  const origins = Array.from(
    new Set(
      menuProducts
        .map((product) => localizedProduct(product, language).origin)
        .filter((origin): origin is string => Boolean(origin)),
    ),
  )

  return (
    <section id="cerita" className="section-padding border-t border-brown/15 bg-paper">
      <div className="site-container grid gap-8 sm:gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <p className="eyebrow">{t('story.eyebrow')}</p>
          <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2.25rem,8vw,5.2rem)] leading-[0.95] tracking-[-0.04em] text-charcoal sm:mt-5 sm:max-w-[13ch] sm:leading-[0.94] sm:tracking-[-0.045em]">
            {t('story.titleLead')} <em className="italic text-chili">{t('story.titleAccent')}</em>
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-6">
          <p className="max-w-[52ch] text-[0.92rem] leading-7 text-brown sm:text-[0.95rem]">{t('story.body')}</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-charcoal/12 pt-6 sm:grid-cols-3">
            {origins.map((origin) => (
              <li key={origin} className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-brown/80">
                {origin}
              </li>
            ))}
            <li className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-brown/80">
              {t('story.originDrink')}
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  const { t } = useLanguage()
  const wa = whatsappHref('Halo Kedai Mama Liya, saya ingin memesan.')
  const waDisplay = siteConfig.whatsappDisplay
  return (
    <section id="kontak" className="section-padding relative overflow-hidden border-t border-brown/15 bg-ivory">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/lokasi-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div className="site-container relative z-10">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-6 sm:mb-10">
          <div>
            <p className="eyebrow">{t('contact.eyebrow')}</p>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,8vw,5.2rem)] leading-[0.95] tracking-[-0.04em] text-charcoal sm:leading-[0.94] sm:tracking-[-0.045em]">
              {t('contact.titleLead')} <em className="italic text-chili">{t('contact.titleAccent')}</em>
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-7 text-brown">{t('contact.body')}</p>
        </header>

        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Google Maps embed */}
          <div className="relative min-h-[260px] w-full max-w-full overflow-hidden rounded-[1.4rem] border border-brown/20 bg-paper shadow-[0_30px_80px_-56px_rgb(36_28_24/55%)] sm:min-h-[320px] sm:rounded-[1.6rem] lg:min-h-full">
            <iframe
              title={t('contact.mapTitle')}
              src={siteConfig.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
            <a
              href={siteConfig.mapShortLink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full bg-charcoal/95 px-3.5 py-2 text-[0.72rem] font-semibold text-paper shadow-lg backdrop-blur-sm hover:-translate-y-0.5 hover:bg-espresso sm:bottom-4 sm:left-4 sm:px-4"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              {t('contact.mapOpen')}
            </a>
          </div>

          {/* Contact cards */}
          <div className="grid gap-4">
            <Tilt3DCard
              maxTilt={7}
              lift={-4}
              scale={1.02}
              glareOpacity={0.28}
              className="relative flex min-h-[120px] items-center justify-center py-5 pl-[13%] pr-[14%] text-center drop-shadow-[0_10px_18px_rgb(36_28_24/28%)] transition-[filter] duration-300 hover:drop-shadow-[0_20px_26px_rgb(36_28_24/42%)] sm:min-h-[132px] sm:py-6 sm:pl-[14%] sm:pr-[15%]"
            >
              <img
                src="/images/contact-scroll-card.png"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable="false"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill"
              />
              <div className="relative z-10 flex flex-col items-center gap-1.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-chili/15 text-chili">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-[#6b462f]">
                    {t('contact.addressTitle')}
                  </span>
                  <p className="mt-1 max-w-[34ch] break-words text-[0.82rem] font-semibold leading-5 text-[#241812] sm:text-sm">{siteConfig.address}</p>
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard
              maxTilt={7}
              lift={-4}
              scale={1.02}
              glareOpacity={0.28}
              className="relative flex min-h-[144px] items-center justify-center py-5 pl-[13%] pr-[14%] text-center drop-shadow-[0_10px_18px_rgb(36_28_24/28%)] transition-[filter] duration-300 hover:drop-shadow-[0_20px_26px_rgb(36_28_24/42%)] sm:min-h-[156px] sm:py-6 sm:pl-[14%] sm:pr-[15%]"
            >
              <img
                src="/images/contact-scroll-card.png"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable="false"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill"
              />
              <div className="relative z-10 flex flex-col items-center gap-1.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#25D366]/20 text-[#127332]">
                  <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-[#6b462f]">
                    {t('contact.waTitle')}
                  </span>
                  <p className="mt-0.5 break-words text-[0.82rem] font-semibold leading-5 text-[#241812] sm:text-sm">{waDisplay}</p>
                  {wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex min-h-[2.5rem] items-center gap-2 rounded-full bg-chili px-5 text-[0.76rem] font-bold text-paper shadow-sm hover:bg-chili-dark sm:min-h-[2.35rem]"
                    >
                      {t('contact.cta')}
                    </a>
                  )}
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard
              maxTilt={7}
              lift={-4}
              scale={1.02}
              glareOpacity={0.28}
              className="relative flex min-h-[118px] items-center justify-center py-5 pl-[13%] pr-[14%] text-center drop-shadow-[0_10px_18px_rgb(36_28_24/28%)] transition-[filter] duration-300 hover:drop-shadow-[0_20px_26px_rgb(36_28_24/42%)] sm:min-h-[126px] sm:py-6 sm:pl-[14%] sm:pr-[15%]"
            >
              <img
                src="/images/contact-scroll-card.png"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable="false"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill"
              />
              <div className="relative z-10 flex flex-col items-center gap-1.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#8b6340]/20 text-[#5a3b28]">
                  <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-[#6b462f]">
                    {t('contact.hoursTitle')}
                  </span>
                  <p className="mt-0.5 break-words text-[0.82rem] font-semibold leading-5 text-[#241812] sm:text-sm">{siteConfig.hours}</p>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  )
}