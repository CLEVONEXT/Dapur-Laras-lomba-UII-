import { AtSign, Clock, MapPin, MessageCircle } from 'lucide-react'
import { brandConfig, buildWhatsAppUrl } from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'
import { SlideReveal } from '../animation/SlideReveal'

export function ContactSection() {
  const { t } = useLanguage()
  const whatsappHref = buildWhatsAppUrl(t('whatsapp.general'))

  return (
    <section id="kontak" className="section-padding border-t border-brown/15 bg-ivory">
      <div className="site-container">
        <div className="noise-surface relative overflow-hidden rounded-[1.8rem] border border-brown/15 bg-sand/45 p-6 sm:rounded-[2.8rem] sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-chili/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-14 h-64 w-64 rounded-full bg-terracotta/10"
          />
          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <SlideReveal direction="left" distance={48} parallax={false}>
              <p className="eyebrow">{t('contact.eyebrow')}</p>
              <h2 className="editorial-title mt-4 max-w-[650px] !text-[clamp(3.3rem,7vw,6.6rem)]">
                {t('contact.title')} <em>{t('contact.titleAccent')}</em>
              </h2>
              <p className="mt-6 max-w-[520px] text-sm leading-7 text-brown">{t('contact.body')}</p>

              <div className="mt-8 flex flex-col items-start gap-3">
                <a
                  href={whatsappHref ?? brandConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-button"
                >
                  {whatsappHref ? (
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <AtSign className="h-4 w-4" aria-hidden="true" />
                  )}
                  {whatsappHref ? t('contact.cta') : t('contact.ctaInstagram')}
                </a>
                <p className="text-[11px] leading-5 text-brown/70">{t('contact.ctaNote')}</p>
              </div>
            </SlideReveal>

            <SlideReveal direction="right" distance={42} delay={0.08}>
              <div className="grid content-center gap-3 sm:grid-cols-2">
                <div className="rounded-[1.3rem] border border-white/50 bg-paper/60 p-5 backdrop-blur-sm">
                  <AtSign className="mb-4 h-4 w-4 text-chili" aria-hidden="true" />
                  <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-brown/65">
                    {t('contact.instagram')}
                  </span>
                  <a
                    href={brandConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-display text-2xl leading-none hover:text-chili"
                  >
                    {brandConfig.instagramHandle}
                  </a>
                </div>

                <div className="rounded-[1.3rem] border border-white/50 bg-paper/60 p-5 backdrop-blur-sm">
                  <MapPin className="mb-4 h-4 w-4 text-chili" aria-hidden="true" />
                  <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-brown/65">
                    {t('contact.addressTitle')}
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-5 text-charcoal">
                    {t('contact.addressBody')}
                  </p>
                </div>

                <div className="rounded-[1.3rem] border border-white/50 bg-paper/60 p-5 backdrop-blur-sm sm:col-span-2">
                  <Clock className="mb-4 h-4 w-4 text-chili" aria-hidden="true" />
                  <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-brown/65">
                    {t('contact.hoursTitle')}
                  </span>
                  <p className="mt-1 text-sm leading-6 text-charcoal/78">{t('contact.hoursBody')}</p>
                </div>
              </div>
            </SlideReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
