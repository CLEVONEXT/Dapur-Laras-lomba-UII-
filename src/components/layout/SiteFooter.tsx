import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react'
import { siteConfig, whatsappHref } from '../../data/siteConfig'
import { useLanguage } from '../../i18n/LanguageContext'

export default function SiteFooter() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()
  const wa = whatsappHref('Halo Kedai Mama Liya, saya ingin bertanya tentang menu.')

  const links = [
    { href: '#beranda', key: 'nav.home' },
    { href: '#menu', key: 'nav.menu' },
    { href: '#cerita', key: 'nav.story' },
    { href: '#kontak', key: 'nav.contact' },
  ]

  return (
    <footer className="relative overflow-hidden bg-charcoal pb-[calc(6.25rem+env(safe-area-inset-bottom,0px))] pt-12 text-paper sm:pt-14 lg:pb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-chili/25 blur-[110px]"
      />
      <div className="site-container relative">
        <div className="grid gap-10 border-b border-white/12 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#beranda" className="inline-flex items-center gap-3">
              <img src="/brand/logo-kedai-mama-lia.webp" alt="" className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11" />
              <span className="flex min-w-0 flex-col leading-none">
                <span className="font-display text-[1.7rem] font-medium italic tracking-[-0.01em] sm:text-[2rem]">
                  Kedai <span className="text-gold">Mama Liya</span>
                </span>
                <span className="mt-1 font-mono text-[0.52rem] uppercase tracking-[0.24em] text-paper/55">
                  {t('brand.tagline')}
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm font-display text-2xl italic leading-[1.15] text-paper/85">
              “{t('footer.tagline')}”
            </p>
            <p className="mt-4 max-w-sm text-xs leading-6 text-paper/55">{t('footer.about')}</p>
            <p className="mt-5 inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#e2b578]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {t('footer.location')}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 font-mono text-[0.58rem] font-medium uppercase tracking-[0.17em] text-[#e2b578]">
              {t('footer.explore')}
            </h3>
            <ul className="space-y-3 text-sm">
              {links.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-flex items-center gap-1.5 text-paper/68 hover:text-paper">
                    {t(item.key)}
                    <ArrowUpRight className="h-3 w-3 opacity-45" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="mb-4 font-mono text-[0.58rem] font-medium uppercase tracking-[0.17em] text-[#e2b578]">
              {t('footer.contact')}
            </h3>
            <div className="space-y-3 text-sm text-paper/68">
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-paper"
                >
                  <MessageCircle className="h-4 w-4 text-[#e2b578]" aria-hidden="true" />
                  WhatsApp · {siteConfig.whatsappDisplay}
                </a>
              ) : (
                <p className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-paper/45">
                  <MessageCircle className="h-4 w-4 text-[#e2b578]" aria-hidden="true" />
                  {t('footer.contactPending')}
                </p>
              )}
              <p className="flex items-start gap-2 break-words text-xs leading-6 text-paper/55">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e2b578]" aria-hidden="true" />
                {siteConfig.address}
              </p>
              <p className="text-xs leading-6 text-paper/62">{siteConfig.hours}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-[10px] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. {t('footer.rights')}
          </p>
          <p className="font-mono uppercase tracking-[0.14em]">
            {t('footer.tagline')} · {t('footer.location')}
          </p>
        </div>
      </div>
    </footer>
  )
}