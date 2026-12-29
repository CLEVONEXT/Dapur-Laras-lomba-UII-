import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { menuProducts, localizedProduct } from '../../data/kedaiMamaLia'
import { useLanguage } from '../../i18n/LanguageContext'
import { useCart } from '../../context/CartContext'

const LINKS = [
  { id: 'beranda', href: '#beranda', key: 'nav.home' },
  { id: 'menu', href: '#menu', key: 'nav.menu' },
  { id: 'cerita', href: '#cerita', key: 'nav.story' },
  { id: 'kontak', href: '#kontak', key: 'nav.contact' },
]

const SECTION_TO_NAV: Record<string, 'beranda' | 'menu' | 'story' | 'contact'> = {
  beranda: 'beranda',
  menu: 'menu',
  cerita: 'story',
  kontak: 'contact',
}

interface SiteNavbarProps {
  onNavigateToProduct: (productId: string, section?: 'menu' | 'story' | 'contact' | 'beranda') => void
  onOpenDetail: (productId: string) => void
}

export default function SiteNavbar({ onNavigateToProduct, onOpenDetail }: SiteNavbarProps) {
  const { language, setLanguage, t } = useLanguage()
  const { totalCount, openCart } = useCart()
  const reduced = useReducedMotion()
  const [compact, setCompact] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('beranda')
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const searchBoxRef = useRef<HTMLDivElement>(null)
  const lastScroll = useRef(0)
  const navLockUntil = useRef(0)

  // Desktop: bar shrinks once the user scrolls down, expands again on scroll up
  useEffect(() => {
    lastScroll.current = window.scrollY
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY)
        setScrolled(y > 24)
        if (reduced) {
          setCompact(false)
        } else if (performance.now() < navLockUntil.current) {
          // Keep bar width stable while jumping to a section so the active capsule slides cleanly
        } else if (y > 120 && y > lastScroll.current + 3) {
          setCompact(true)
        } else if (y < lastScroll.current - 3 || y < 120) {
          setCompact(false)
        }
        lastScroll.current = y
        frame = 0
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduced])

  // Track the section currently in view using a monotonic scroll-spy line so the
  // active capsule never bounces back and forth between adjacent sections.
  useEffect(() => {
    const orderedIds = ['beranda', 'menu', 'pesanan', 'cerita', 'kontak']
    let frame = 0

    const updateActive = () => {
      frame = 0
      if (performance.now() < navLockUntil.current) return

      const scrollY = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      if (scrollY + window.innerHeight >= docHeight - 24) {
        setActiveSection('kontak')
        return
      }

      const probe = scrollY + Math.min(window.innerHeight * 0.32, 260)
      let current = 'beranda'
      for (const id of orderedIds) {
        const node = document.getElementById(id)
        if (!node) continue
        if (node.offsetTop <= probe) current = id
      }
      setActiveSection(current === 'pesanan' ? 'menu' : current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateActive)
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  // Close search dropdown when clicking outside
  useEffect(() => {
    if (!searchOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [searchOpen])

  // Escape closes every open panel
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setSearchOpen(false)
      setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (searchOpen) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60)
      return () => window.clearTimeout(id)
    }
    setQuery('')
  }, [searchOpen])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return menuProducts
      .map((product) => {
        const copy = localizedProduct(product, language)
        const haystack = [product.name, product.id, copy.origin ?? '', copy.subtitle, copy.description]
          .join(' ')
          .toLowerCase()
        return haystack.includes(q) ? { product, origin: copy.origin } : null
      })
      .filter((entry): entry is { product: (typeof menuProducts)[number]; origin: string | null } => entry !== null)
  }, [query, language])

  const go = (event: React.MouseEvent, href: string) => {
    event.preventDefault()
    const id = href.replace('#', '')
    setMobileOpen(false)
    setSearchOpen(false)
    if (id === 'beranda' || id === 'menu' || id === 'cerita' || id === 'kontak') {
      const section = SECTION_TO_NAV[id]
      navLockUntil.current = performance.now() + (reduced ? 80 : 900)
      setActiveSection(id)
      if (section) onNavigateToProduct('', section)
      document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    }
  }

  const runSearch = (event: React.FormEvent) => {
    event.preventDefault()
    const first = results[0]
    if (!first) return
    onOpenDetail(first.product.id)
    setSearchOpen(false)
  }

  const transition = reduced ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }

  const expandedNav = !compact

  return (
    <>
      {/* ---------- Desktop capsule / glassmorphism, shrinks on scroll ---------- */}
      <div className="pointer-events-none fixed inset-x-0 top-3 z-40 hidden justify-center md:flex">
        <motion.header
          initial={false}
          animate={{
            width: compact ? 'min(calc(100% - 4rem), 1040px)' : 'min(calc(100% - 4rem), 1340px)',
            paddingTop: compact ? 6 : 10,
            paddingBottom: compact ? 6 : 10,
          }}
          transition={transition}
          className={`glass-nav pointer-events-auto relative ${compact ? 'glass-nav--compact' : 'glass-nav--top'}`}
        >
          <div className="flex min-w-0 items-center gap-2 px-2 sm:gap-3 sm:px-4">
            <a href="#beranda" onClick={(e) => go(e, '#beranda')} className="group flex min-w-0 shrink items-center gap-2.5">
              <img
                src="/brand/logo-kedai-mama-lia.webp"
                alt=""
                className={`${compact ? 'h-8 w-8' : 'h-10 w-10'} shrink-0 object-contain transition-[width,height] duration-300`}
              />
              <span className="flex min-w-0 flex-col leading-none">
                <span
                  className={`truncate font-display font-medium italic tracking-[-0.01em] text-charcoal transition-[font-size] duration-300 ${
                    compact ? 'text-[1.35rem]' : 'text-[1.65rem]'
                  }`}
                >
                  Kedai <span className="text-chili">Mama Lia</span>
                </span>
                <span
                  className={`mt-0.5 font-mono uppercase tracking-[0.24em] text-brown/65 ${
                    expandedNav ? 'block text-[0.52rem]' : 'hidden'
                  }`}
                >
                  {t('brand.tagline')}
                </span>
              </span>
            </a>

            {/* Search right beside the logo name */}
            <div ref={searchBoxRef} className="relative ml-1 hidden min-w-0 flex-1 sm:block sm:max-w-[290px]">
              <form onSubmit={runSearch} role="search" className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brown/70"
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  value={query}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setSearchOpen(true)
                  }}
                  type="search"
                  aria-label={t('nav.search')}
                  placeholder={t('nav.searchPlaceholder')}
                  className="h-10 w-full rounded-full border border-brown/14 bg-paper/55 pl-10 pr-3 text-[0.78rem] text-charcoal placeholder:text-brown/55 focus:border-chili/40 focus:outline-none"
                />
              </form>
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-[calc(100%+0.7rem)] z-50 w-[min(360px,80vw)] overflow-hidden rounded-2xl border border-brown/15 bg-paper shadow-[0_24px_60px_-28px_rgb(36_28_24/55%)]"
                  >
                    {query.trim() === '' ? (
                      <ul className="p-2">
                        <li className="px-3 pb-1 pt-2 font-mono text-[0.56rem] uppercase tracking-[0.18em] text-brown/55">
                          {t('showcase.eyebrow')}
                        </li>
                        {menuProducts.map((item) => (
                          <li key={item.id}>
                            <button
                              type="button"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                onOpenDetail(item.id)
                                setSearchOpen(false)
                              }}
                              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-sand/60"
                            >
                              <img src={item.image} alt="" className="h-9 w-9 shrink-0 object-contain" />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[0.8rem] font-semibold text-charcoal">
                                  {item.name}
                                </span>
                                <span className="block truncate text-[0.68rem] text-brown/70">
                                  {localizedProduct(item, language).origin ?? t('showcase.menuMinuman')}
                                </span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : results.length > 0 ? (
                      <ul className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
                        {results.map(({ product, origin }) => (
                          <li key={product.id}>
                            <button
                              type="button"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                onOpenDetail(product.id)
                                setSearchOpen(false)
                              }}
                              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-sand/60"
                            >
                              <img src={product.image} alt="" className="h-9 w-9 shrink-0 object-contain" />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[0.8rem] font-semibold text-charcoal">
                                  {product.name}
                                </span>
                                <span className="block truncate text-[0.68rem] text-brown/70">
                                  {origin ?? t('showcase.menuMinuman')}
                                </span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="px-4 py-5 text-[0.78rem] text-brown/70">{t('nav.searchEmpty')}</p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Nav links: active item is a black capsule */}
            <nav aria-label={t('splash.aria')} className="ml-auto flex items-center gap-0.5">
              {LINKS.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => go(e, link.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative hidden rounded-full px-4 py-2 text-[0.78rem] font-semibold transition-colors lg:inline-flex lg:items-center ${
                      isActive ? 'text-paper' : 'text-charcoal/70 hover:bg-charcoal/6 hover:text-charcoal'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="km-desktop-nav-capsule"
                        transition={reduced ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-full bg-charcoal shadow-[0_10px_24px_-12px_rgb(36_28_24/80%)]"
                      />
                    )}
                    <span className="relative z-10">{t(link.key)}</span>
                  </a>
                )
              })}
            </nav>

            {/* Language switcher */}
            <div
              role="group"
              aria-label={t('language.label')}
              className="flex shrink-0 items-center rounded-full border border-brown/14 bg-paper/50 p-0.5"
            >
              {(['id', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={language === code}
                  onClick={() => setLanguage(code)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[0.62rem] font-medium uppercase tracking-[0.08em] ${
                    language === code ? 'bg-charcoal text-paper' : 'text-brown/70 hover:text-charcoal'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={openCart}
              aria-label={language === 'id' ? `Buka keranjang (${totalCount} item)` : `Open cart (${totalCount} items)`}
              className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brown/16 bg-paper/70 text-charcoal hover:border-chili hover:bg-paper hover:text-chili"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {totalCount > 0 && (
                <span className="absolute -right-1 -top-1 grid min-w-[1.2rem] h-[1.2rem] place-items-center rounded-full bg-chili px-1 font-mono text-[0.6rem] font-bold leading-none text-paper shadow-sm">
                  {totalCount > 99 ? '99+' : totalCount}
                </span>
              )}
            </button>

            <a
              href="#menu"
              onClick={(e) => go(e, '#menu')}
              className="shrink-0 rounded-full bg-chili px-4 py-2 text-[0.76rem] font-bold text-paper shadow-[0_10px_22px_-14px_rgb(127_32_32/80%)] hover:-translate-y-0.5 hover:bg-chili-dark"
            >
              {t('nav.menuLabel')}
            </a>
          </div>
        </motion.header>
      </div>

      {/* ---------- Mobile: compact top bar (brand + language + menu sheet) ---------- */}
      <header
        className={`fixed inset-x-0 top-0 z-40 md:hidden ${
          scrolled ? 'border-b border-brown/10 bg-ivory/90 backdrop-blur-xl' : 'border-b border-transparent bg-ivory/70 backdrop-blur-md'
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <a href="#beranda" onClick={(e) => go(e, '#beranda')} className="flex min-w-0 items-center gap-2">
            <img src="/brand/logo-kedai-mama-lia.webp" alt="" className="h-9 w-9 shrink-0 object-contain" />
            <span className="truncate font-display text-[1.3rem] font-medium italic leading-none tracking-[-0.01em] text-charcoal">
              Kedai <span className="text-chili">Mama Lia</span>
            </span>
          </a>
          <div className="flex items-center gap-2">
            <div role="group" aria-label={t('language.label')} className="flex items-center rounded-full border border-brown/14 bg-paper/60 p-0.5">
              {(['id', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={language === code}
                  onClick={() => setLanguage(code)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[0.6rem] font-medium uppercase tracking-[0.08em] ${
                    language === code ? 'bg-charcoal text-paper' : 'text-brown/70'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={openCart}
              aria-label={language === 'id' ? `Buka keranjang (${totalCount} item)` : `Open cart (${totalCount} items)`}
              className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brown/16 bg-paper/70 text-charcoal"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {totalCount > 0 && (
                <span className="absolute -right-1 -top-1 grid min-w-[1.15rem] h-[1.15rem] place-items-center rounded-full bg-chili px-1 font-mono text-[0.56rem] font-bold leading-none text-paper shadow-sm">
                  {totalCount > 99 ? '99+' : totalCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-brown/16 text-charcoal"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t('nav.closeMobile') : t('nav.openMobile')}
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              aria-label={t('nav.closeMobile')}
              className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              aria-label={t('nav.mobileTitle')}
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 top-3 rounded-[1.4rem] border border-brown/12 bg-paper p-3 shadow-[0_28px_60px_-28px_rgb(36_28_24/60%)]"
            >
              <div className="flex items-center justify-between gap-2 px-2 pb-2">
                <span className="font-display text-lg font-medium italic text-charcoal">
                  Kedai <span className="text-chili">Mama Lia</span>
                </span>
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full border border-brown/16 text-charcoal"
                  aria-label={t('nav.closeMobile')}
                  onClick={() => setMobileOpen(false)}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="flex flex-col">
                {LINKS.map((link) => {
                  const isActive = activeSection === link.id
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => go(e, link.href)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`rounded-full px-4 py-3 text-[0.95rem] font-semibold ${
                        isActive
                          ? 'bg-charcoal text-paper'
                          : 'text-charcoal/80 hover:bg-sand/60 hover:text-charcoal'
                      }`}
                    >
                      {t(link.key)}
                    </a>
                  )
                })}
              </div>
              <div className="mt-2 border-t border-brown/12 px-2 pt-3">
                <div className="flex items-center gap-3 rounded-xl border border-brown/14 bg-ivory/70 px-3 py-2">
                  <img src="/brand/logo-kedai-mama-lia.webp" alt="" className="h-8 w-8 object-contain" />
                  <p className="font-display text-base italic text-brown">“Rasa yang punya asal.”</p>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}