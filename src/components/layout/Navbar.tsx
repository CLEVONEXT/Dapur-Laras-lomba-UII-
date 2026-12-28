import { useEffect, useRef, useState } from 'react'
import { Globe2, Menu, Search, ShoppingBag, X } from 'lucide-react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import { BrandMark } from '../ui/BrandMark'
import { navItems, brandConfig } from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'

interface NavbarProps {
  activeSection: string
  onOpenSearch: () => void
  cartCount: number
  onOpenCart: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const

export function Navbar({ activeSection, onOpenSearch, cartCount, onOpenCart }: NavbarProps) {
  const { language, toggleLanguage, t } = useLanguage()
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const lastScroll = useRef(0)
  const [compact, setCompact] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (value) => {
    const y = Math.max(0, value)
    setScrolled(y > 24)
    if (reduced) {
      setCompact(false)
    } else if (y > 90 && y > lastScroll.current + 3) {
      setCompact(true)
    } else if (y < lastScroll.current - 3 || y < 90) {
      setCompact(false)
    }
    lastScroll.current = y
  })

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const navLabel = (id: string) => {
    const item = navItems.find((entry) => entry.id === id)
    if (!item) return ''
    return language === 'id' ? item.idLabel : item.enLabel
  }

  const activeNavSection =
    activeSection === 'pengalaman'
      ? 'koleksi'
      : activeSection === 'pengiriman'
        ? 'keunggulan'
        : activeSection === 'kontak'
          ? 'lokasi'
          : activeSection

  const transition = reduced ? { duration: 0 } : { duration: 0.48, ease: EASE }

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 flex justify-center px-2 sm:px-4">
        <motion.header
          initial={false}
          animate={{
            width: compact ? 'min(calc(100% - 1rem), 1120px)' : 'min(calc(100% - 1rem), 1320px)',
            paddingTop: compact ? 8 : 13,
            paddingBottom: compact ? 8 : 13,
          }}
          transition={transition}
          className={`glass-nav relative min-w-0 ${compact ? 'glass-nav--compact' : 'glass-nav--top'
            } ${scrolled ? 'opacity-[0.98]' : ''}`}
        >
          <div className="flex min-w-0 items-center gap-2 px-2.5 sm:gap-4 sm:px-5">
            <a
              href="#beranda"
              onClick={() => setMobileOpen(false)}
              className="flex min-w-0 shrink items-center gap-2 rounded-lg focus-visible:outline-none sm:gap-3"
              aria-label={brandConfig.name}
            >
              <motion.span
                animate={{ scale: compact ? 0.88 : 1 }}
                transition={transition}
                className="block shrink-0 origin-left"
              >
                <BrandMark className="h-8 w-8 drop-shadow-sm sm:h-10 sm:w-10" />
              </motion.span>
              <span className="flex min-w-0 flex-col leading-none">
                <span className="whitespace-nowrap font-display text-[1.2rem] tracking-[-0.025em] text-charcoal sm:text-[1.55rem]">
                  {brandConfig.name}
                </span>
                <motion.span
                  animate={{ opacity: compact ? 0.55 : 1 }}
                  className="mt-0.5 hidden font-mono text-[8px] uppercase tracking-[0.2em] text-brown sm:block"
                >
                  {t('brand.tagline')}
                </motion.span>
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenSearch}
              className="group hidden min-w-0 flex-1 items-center gap-2 rounded-full border border-brown/15 bg-white/35 px-3 py-2 text-left text-xs font-medium text-brown/80 hover:border-chili/30 hover:bg-white/55 hover:text-charcoal sm:flex md:max-w-[250px] lg:max-w-[280px]"
              aria-label={t('nav.search')}
              title={t('nav.search')}
            >
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden truncate sm:block">{t('nav.search')}</span>
            </button>

            <nav
              aria-label={t('nav.aria')}
              className="ml-auto hidden items-center gap-0.5 lg:flex"
            >
              {navItems.map((item) => {
                const isActive = activeNavSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`relative rounded-full px-3 py-2 text-[12px] font-semibold tracking-[0.01em] ${isActive ? 'text-chili' : 'text-charcoal/72 hover:text-charcoal'
                      }`}
                  >
                    {navLabel(item.id)}
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-indicator"
                        className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-chili"
                        transition={reduced ? { duration: 0 } : { duration: 0.45, ease: EASE }}
                      />
                    )}
                  </a>
                )
              })}
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 lg:ml-0">
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-brown/15 bg-white/30 px-2 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-charcoal/80 hover:border-chili/35 hover:bg-white/55 hover:text-chili sm:gap-1.5 sm:px-2.5"
                aria-label={t('language.switchTo')}
                title={t('language.switchTo')}
              >
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{language === 'id' ? 'ID' : 'EN'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                className="relative grid h-9 w-9 place-items-center rounded-full border border-brown/15 bg-white/30 text-charcoal hover:border-chili/35 hover:bg-white/55 hover:text-chili"
                aria-label={`${t('nav.cart')}${cartCount > 0 ? ` (${cartCount})` : ''}`}
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 grid min-h-4 min-w-4 place-items-center rounded-full bg-chili px-1 text-[9px] font-bold leading-none text-paper">
                    {cartCount}
                  </span>
                )}
              </button>

              <a
                href="#koleksi"
                className="hidden min-h-9 items-center justify-center rounded-full bg-chili px-4 py-2 text-[11px] font-bold text-paper shadow-[0_12px_28px_-16px_rgba(143,29,29,0.8)] hover:bg-chili-dark xl:flex"
              >
                {t('nav.order')}
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((current) => !current)}
                className="grid h-9 w-9 place-items-center rounded-full border border-brown/15 bg-white/30 text-charcoal hover:bg-white/55 lg:hidden"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? t('product.close') : t('nav.menu')}
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.28, ease: EASE }}
                className="overflow-hidden lg:hidden"
              >
                <nav
                  aria-label={t('nav.mobileTitle')}
                  className="mx-3 mb-2 mt-3 flex flex-col border-t border-brown/15 pt-3 sm:mx-5"
                >
                  {navItems.map((item) => {
                    const isActive = activeSection === item.id
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold ${isActive
                            ? 'bg-chili text-paper'
                            : 'text-charcoal hover:bg-white/45'
                          }`}
                      >
                        <span>{navLabel(item.id)}</span>
                        {isActive && (
                          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/75">
                            {t('nav.current')}
                          </span>
                        )}
                      </a>
                    )
                  })}
                  <a
                    href="#kontak"
                    onClick={() => setMobileOpen(false)}
                    className="mt-2 flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-charcoal/75 hover:bg-white/45"
                  >
                    {t('nav.contact')}
                  </a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      </div>
    </>
  )
}
