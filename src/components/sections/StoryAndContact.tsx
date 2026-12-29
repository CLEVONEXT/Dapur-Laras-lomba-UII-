import { Clock, ExternalLink, MapPin, MessageCircle } from 'lucide-react'
import { menuProducts, localizedProduct } from '../../data/kedaiMamaLia'
import { siteConfig, whatsappHref } from '../../data/siteConfig'
import { useLanguage } from '../../i18n/LanguageContext'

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
      <div className="site-container grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <p className="eyebrow">{t('story.eyebrow')}</p>
          <h2 className="mt-5 max-w-[13ch] font-display text-[clamp(2.8rem,5.6vw,5.2rem)] leading-[0.94] tracking-[-0.045em] text-charcoal">
            {t('story.titleLead')} <em className="italic text-chili">{t('story.titleAccent')}</em>
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-6">
          <p className="max-w-[52ch] text-[0.95rem] leading-7 text-brown">{t('story.body')}</p>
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
            <h2 className="mt-4 font-display text-[clamp(2.8rem,5.6vw,5.2rem)] leading-[0.94] tracking-[-0.045em] text-charcoal">
              {t('contact.titleLead')} <em className="italic text-chili">{t('contact.titleAccent')}</em>
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-7 text-brown">{t('contact.body')}</p>
        </header>

        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Google Maps embed */}
          <div className="relative min-h-[320px] overflow-hidden rounded-[1.6rem] border border-brown/20 bg-paper shadow-[0_30px_80px_-56px_rgb(36_28_24/55%)] lg:min-h-full">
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
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-charcoal/95 px-4 py-2 text-[0.72rem] font-semibold text-paper shadow-lg backdrop-blur-sm hover:-translate-y-0.5 hover:bg-espresso"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              {t('contact.mapOpen')}
            </a>
          </div>

          {/* Contact cards */}
          <div className="grid gap-4">
            <div className="rounded-[1.4rem] border border-brown/20 bg-paper/90 p-6 shadow-sm backdrop-blur-[2px]">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-chili/10 text-chili">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-brown/70">
                    {t('contact.addressTitle')}
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-6 text-charcoal">{siteConfig.address}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[1.4rem] border border-brown/20 bg-paper/90 p-6 shadow-sm backdrop-blur-[2px]">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25D366]/15 text-[#128C3E]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-brown/70">
                    {t('contact.waTitle')}
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-6 text-charcoal">{waDisplay}</p>
                  {wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[2.75rem] items-center gap-2 rounded-full bg-chili px-5 text-[0.78rem] font-bold text-paper hover:bg-chili-dark"
                    >
                      {t('contact.cta')}
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-[1.4rem] border border-brown/20 bg-paper/90 p-6 shadow-sm backdrop-blur-[2px]">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand/45 text-brown">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-brown/70">
                    {t('contact.hoursTitle')}
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-6 text-charcoal">{siteConfig.hours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}