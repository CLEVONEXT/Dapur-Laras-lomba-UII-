import { useEffect, useRef, useState } from 'react'
import { Flame, Menu, Search, ShoppingBag, X } from 'lucide-react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import { BrandMark } from '../ui/BrandMark'
import { brandConfig } from '../../data/sambal'

export interface NavItem {
  id: string
  label: string
  href: string
}

export const navItems: NavItem[] = [
  { id: 'beranda', label: 'Beranda', href: '#beranda' },
  { id: 'jelajahi', label: 'Jelajahi Sambal', href: '#jelajahi' },
  { id: 'cerita', label: 'Cerita Nusantara', href: '#cerita' },
  { id: 'tentang', label: 'Tentang Kami', href: '#tentang' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
]

interface NavbarProps {
  activeSection: string
  onOpenSearch: () => void
  cartCount: number
  onOpenCart: () => void
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const
const TOP_THRESHOLD = 48
const SHRINK_THRESHOLD = 96

export function Navbar({ activeSection, onOpenSearch, cartCount, onOpenCart }: NavbarProps) {
  const prefersReduced = useReducedMotion()
  const { scrollY } = useScroll()
  const canCompactOnScroll = useRef(true)

  const [atTop, setAtTop] = useState(true)
  const [isCompact, setIsCompact] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const clamped = Math.max(0, latest)
    const isAtTop = clamped <= TOP_THRESHOLD
    setAtTop(isAtTop)

    if (isAtTop) {
      setIsCompact(false)
    } else if (clamped > SHRINK_THRESHOLD && canCompactOnScroll.current) {
      setIsCompact(true)
    }
  })

  useEffect(() => {
    const resetOnClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element) || !target.closest('a[href^="#"]')) return

      canCompactOnScroll.current = false
      setIsCompact(false)
    }
    const resumeOnWheel = () => {
      canCompactOnScroll.current = true
    }
    const resumeOnKeyScroll = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) {
        canCompactOnScroll.current = true
      }
    }

    document.addEventListener('click', resetOnClick, true)
    window.addEventListener('wheel', resumeOnWheel, { passive: true })
    window.addEventListener('touchmove', resumeOnWheel, { passive: true })
    window.addEventListener('keydown', resumeOnKeyScroll)

    return () => {
      document.removeEventListener('click', resetOnClick, true)
      window.removeEventListener('wheel', resumeOnWheel)
      window.removeEventListener('touchmove', resumeOnWheel)
      window.removeEventListener('keydown', resumeOnKeyScroll)
    }
  }, [])

  const compactState = isCompact && !mobileMenuOpen
  const hasSurface = !atTop || mobileMenuOpen
  const transition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.36, ease: EDITORIAL_EASE }

  return (
    <motion.header
      initial={false}
      animate={{
        top: compactState ? 12 : 0,
        width: compactState ? 'min(calc(100% - 2rem), 1160px)' : '100%',
        paddingTop: compactState ? 10 : 22,
        paddingBottom: compactState ? 10 : 22,
        borderRadius: compactState ? 999 : 0,
        backgroundColor: hasSurface ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0)',
        borderColor: compactState || hasSurface ? 'rgba(28, 28, 28, 0.14)' : 'rgba(28, 28, 28, 0)',
        boxShadow: hasSurface
          ? '0 8px 28px -14px rgba(28, 28, 28, 0.14)'
          : '0 0px 0px 0px rgba(28, 28, 28, 0)',
      }}
      transition={transition}
      className={`fixed left-1/2 top-0 z-40 -translate-x-1/2 ${
        compactState ? 'border' : 'border-b'
      } ${
        hasSurface ? 'backdrop-blur-md' : 'backdrop-blur-none'
      }`}
    >
      <div className="mx-auto grid min-h-[40px] w-[calc(100%_-_2.5rem)] max-w-[1320px] grid-cols-[auto_1fr_auto] items-center gap-4 sm:gap-6 lg:gap-8">
        {/* Brand Logo — smoothly scales between expanded and compact */}
        <motion.a
          href="#beranda"
          animate={{ scale: compactState ? 0.88 : 1 }}
          transition={transition}
          style={{ transformOrigin: 'left center' }}
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-chili rounded-md shrink-0"
        >
          <BrandMark className="w-8 h-8 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-charcoal">
              {brandConfig.name}
            </span>
            <motion.span
              animate={{
                opacity: compactState ? 0.72 : 1,
                y: compactState ? -1 : 0,
              }}
              transition={transition}
              className="text-[10px] uppercase tracking-[0.22em] text-terracotta/85 font-medium hidden sm:block mt-0.5"
            >
              Sambal Nusantara
            </motion.span>
          </div>
        </motion.a>

        {/* Desktop Navigation — spacing contracts proportionally when compact */}
        <motion.nav
          aria-label="Navigasi utama"
          style={{ columnGap: compactState ? 22 : 30 }}
          className="hidden lg:flex items-center justify-center"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative text-sm font-medium transition-colors py-1 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-chili rounded ${
                  isActive ? 'text-chili' : 'text-charcoal/80 hover:text-charcoal'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-chili rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            )
          })}
        </motion.nav>

        {/* Search + Primary CTA + Mobile compact trigger */}
        <div className="flex items-center justify-end gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang, ${cartCount} produk`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/40 bg-ivory/80 text-charcoal hover:text-chili hover:border-chili/45 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-chili text-[9px] leading-4 text-center text-ivory font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Cari sambal"
            title="Cari sambal (Ctrl+K)"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-gold/40 bg-ivory/80 text-charcoal/85 hover:text-chili hover:border-chili/45 transition-colors text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span className="hidden xl:inline">Cari Sambal</span>
          </button>

          <motion.a
            href="#karakter-rasa"
            animate={{ scale: compactState ? 0.92 : 1 }}
            transition={transition}
            style={{ transformOrigin: 'right center' }}
            className="hidden xl:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chili text-ivory text-xs sm:text-sm font-semibold tracking-wide hover:bg-terracotta transition-colors shadow-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-chili"
          >
            <Flame className="w-3.5 h-3.5" aria-hidden="true" />
            Temukan Sambal
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/35 bg-ivory/85 text-charcoal hover:bg-sand transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="lg:hidden overflow-hidden border-t border-gold/20 bg-ivory/98 backdrop-blur-md mt-3"
          >
            <nav aria-label="Menu seluler" className="px-6 py-5 flex flex-col gap-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-base font-medium py-1.5 border-b border-sand/80 transition-colors ${
                      isActive ? 'text-chili font-semibold' : 'text-charcoal/85'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
              <a
                href="#karakter-rasa"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-chili text-ivory text-sm font-semibold"
              >
                <Flame className="w-4 h-4" aria-hidden="true" />
                Temukan Sambal Favoritmu
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
