import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Search } from 'lucide-react'
import { menuProducts, localizedProduct } from '../../data/kedaiMamaLia'
import { useLanguage } from '../../i18n/LanguageContext'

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
  const reduced = useReducedMotion()
  const [compact, setCompact] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('beranda')
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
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
            width: compact ? 'min(calc(100% - 3rem), 1060px)' : 'min(calc(100% - 3rem), 1340px)',
            paddingTop: compact ? 6 : 10,
            paddingBottom: compact ? 6 : 10,
          }}
          transition={transition}
          className={`glass-nav pointer-events-auto relative ${compact ? 'glass-nav--compact' : 'glass-nav--top'}`}
        >
          <div className="flex min-w-0 items-center gap-2 px-3 lg:gap-2.5 lg:px-3.5 xl:gap-3 xl:px-4">
            <a href="#beranda" onClick={(e) => go(e, '#beranda')} className="group flex min-w-0 shrink-0 items-center gap-2 xl:gap-2.5">
              <img
                src="/brand/logo-kedai-mama-lia.webp"
                alt=""
                className={`${compact ? 'h-8 w-8' : 'h-9 w-9 xl:h-10 xl:w-10'} shrink-0 object-contain transition-[width,height] duration-300`}
              />
              <span className="flex min-w-0 flex-col leading-none">
                <span
                  className={`truncate font-display font-medium italic tracking-[-0.01em] text-charcoal transition-[font-size] duration-300 ${
                    compact ? 'text-[1.3rem] xl:text-[1.35rem]' : 'text-[1.45rem] xl:text-[1.65rem]'
                  }`}
                >
                  Kedai <span className="text-chili">Mama Liya</span>
                </span>
                <span
                  className={`mt-0.5 font-mono uppercase tracking-[0.22em] text-brown/65 ${
                    expandedNav ? 'hidden text-[0.52rem] xl:block' : 'hidden'
                  }`}
                >
                  {t('brand.tagline')}
                </span>
              </span>
            </a>

            {/* Search right beside the logo name */}
            <div ref={searchBoxRef} className="relative ml-1 hidden min-w-0 flex-1 sm:block sm:max-w-[260px] lg:max-w-[240px] xl:max-w-[290px]">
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
                    className={`relative hidden rounded-full px-2.5 py-2 text-[0.76rem] font-semibold whitespace-nowrap transition-colors lg:inline-flex lg:items-center xl:px-4 xl:text-[0.78rem] ${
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

      {/* ---------- Mobile: compact top bar (brand + language switcher; nav lives in bottom bar) ---------- */}
      <header
        className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top,0px)] md:hidden ${
          scrolled ? 'border-b border-brown/10 bg-ivory/92 backdrop-blur-xl' : 'border-b border-transparent bg-ivory/75 backdrop-blur-md'
        }`}
      >
        <div className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3">
          <a href="#beranda" onClick={(e) => go(e, '#beranda')} className="flex min-w-0 items-center gap-2">
            <img src="/brand/logo-kedai-mama-lia.webp" alt="" className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9" />
            <span className="truncate font-display text-[1.22rem] font-medium italic leading-none tracking-[-0.01em] text-charcoal sm:text-[1.32rem]">
              Kedai <span className="text-chili">Mama Liya</span>
            </span>
          </a>
          <div role="group" aria-label={t('language.label')} className="flex shrink-0 items-center rounded-full border border-brown/14 bg-paper/65 p-0.5">
            {(['id', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={language === code}
                onClick={() => setLanguage(code)}
                className={`min-h-[1.75rem] rounded-full px-2.5 py-1 font-mono text-[0.6rem] font-medium uppercase tracking-[0.08em] ${
                  language === code ? 'bg-charcoal text-paper' : 'text-brown/75'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </header>
    </>
  )
}