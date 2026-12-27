import { ArrowUpRight, AtSign, MapPin, MessageCircle } from 'lucide-react'
import { brandConfig, navItems } from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'
import { SlideReveal } from '../animation/SlideReveal'

export function Footer() {
  const { language, t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-charcoal pb-28 pt-14 text-paper md:pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-chili/20 blur-[110px]"
      />
      <div className="site-container relative">
        <div className="grid gap-10 border-b border-white/12 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <SlideReveal direction="left" distance={40} parallax={false} className="lg:col-span-5">
            <a href="#beranda" className="inline-flex items-center gap-3">
              <img src="/logo.webp" alt="" className="h-10 w-10 object-contain" />
              <span className="font-display text-3xl leading-none">Dapur Laras</span>
            </a>
            <p className="mt-5 max-w-sm font-display text-2xl italic leading-[1.1] text-paper/85">
              “{t('hero.titleLead')} {t('hero.titleAccent')}”
            </p>
            <p className="mt-4 max-w-sm text-xs leading-6 text-paper/55">{t('footer.desc')}</p>
            <p className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#e2b578]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {t('topbar.note')}
            </p>
          </SlideReveal>

          <SlideReveal
            direction="up"
            distance={34}
            delay={0.06}
            parallax={false}
            className="lg:col-span-3"
          >
            <h3 className="mb-4 font-mono text-[9px] font-medium uppercase tracking-[0.17em] text-[#e2b578]">
              {t('footer.explore')}
            </h3>
            <ul className="space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex items-center gap-1.5 text-paper/68 hover:text-paper"
                  >
                    {language === 'id' ? item.idLabel : item.enLabel}
                    <ArrowUpRight className="h-3 w-3 opacity-45" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a href="#pengalaman" className="text-paper/68 hover:text-paper">
                  {language === 'id' ? 'Pengalaman 3D' : '3D experience'}
                </a>
              </li>
            </ul>
          </SlideReveal>

          <SlideReveal
            direction="right"
            distance={40}
            delay={0.12}
            parallax={false}
            className="lg:col-span-4"
          >
            <h3 className="mb-4 font-mono text-[9px] font-medium uppercase tracking-[0.17em] text-[#e2b578]">
              {t('footer.contact')}
            </h3>
            <div className="space-y-3 text-sm text-paper/68">
              <a
                href={`https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent(
                  t('whatsapp.general'),
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-paper"
              >
                <MessageCircle className="h-4 w-4 text-[#e2b578]" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={brandConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-paper"
              >
                <AtSign className="h-4 w-4 text-[#e2b578]" aria-hidden="true" />
                {brandConfig.instagramHandle}
              </a>
              <p className="pt-2 text-xs leading-6 text-paper/48">{t('footer.note')}</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-paper/35">
                {t('footer.admin')} · {language === 'id' ? 'Kontak & peta simulasi' : 'Sample contact & map'}
              </p>
            </div>
          </SlideReveal>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-[10px] text-paper/42 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Dapur Laras. {t('footer.rights')}
          </p>
          <p className="font-mono uppercase tracking-[0.14em]">
            {t('brand.tagline')} · Indonesia
          </p>
        </div>
      </div>
    </footer>
  )
}
