import { useRef, useState } from 'react'
import { Flame, Menu, Search, X } from 'lucide-react'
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
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const
const TOP_THRESHOLD = 48
const SHRINK_THRESHOLD = 96
const DIRECTION_HYSTERESIS = 10

export function Navbar({ activeSection, onOpenSearch }: NavbarProps) {
  const prefersReduced = useReducedMotion()
  const { scrollY } = useScroll()
  const lastScrollY = useRef(0)

  const [atTop, setAtTop] = useState(true)
  const [isCompact, setIsCompact] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const clamped = Math.max(0, latest)
    const isAtTop = clamped <= TOP_THRESHOLD
    setAtTop(isAtTop)

    if (isAtTop) {
      setIsCompact(false)
      lastScrollY.current = clamped
      return
    }

    const delta = clamped - lastScrollY.current
    if (Math.abs(delta) < DIRECTION_HYSTERESIS) {
      return
    }

    if (delta > 0 && clamped > SHRINK_THRESHOLD) {
      setIsCompact(true)
    } else if (delta < 0) {
      setIsCompact(false)
    }

    lastScrollY.current = clamped
  })

  const compactState = isCompact && !mobileMenuOpen
  const hasSurface = !atTop || mobileMenuOpen
  const transition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.36, ease: EDITORIAL_EASE }

  return (
    <motion.header
      initial={false}
      animate={{
        paddingTop: compactState ? 10 : 22,
        paddingBottom: compactState ? 10 : 22,
        backgroundColor: hasSurface ? 'rgba(255, 253, 248, 0.92)' : 'rgba(255, 253, 248, 0)',
        borderBottomColor: hasSurface ? 'rgba(165, 139, 104, 0.28)' : 'rgba(165, 139, 104, 0)',
        boxShadow: hasSurface
          ? '0 8px 28px -14px rgba(41, 35, 30, 0.16)'
          : '0 0px 0px 0px rgba(41, 35, 30, 0)',
      }}
      transition={transition}
      className={`fixed top-0 inset-x-0 z-40 border-b ${
        hasSurface ? 'backdrop-blur-md' : 'backdrop-blur-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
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
          animate={{ columnGap: compactState ? 22 : 36 }}
          transition={transition}
          className="hidden md:flex items-center"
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
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Cari sambal"
            title="Cari sambal (Ctrl+K)"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-gold/40 bg-ivory/80 text-charcoal/85 hover:text-chili hover:border-chili/45 transition-colors text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span className="hidden lg:inline">Cari Sambal</span>
          </button>

          <motion.a
            href="#karakter-rasa"
            animate={{ scale: compactState ? 0.92 : 1 }}
            transition={transition}
            style={{ transformOrigin: 'right center' }}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chili text-ivory text-xs sm:text-sm font-semibold tracking-wide hover:bg-terracotta transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-chili"
          >
            <Flame className="w-3.5 h-3.5" aria-hidden="true" />
            Temukan Sambal
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/35 bg-ivory/85 text-charcoal hover:bg-sand transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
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
            className="md:hidden overflow-hidden border-t border-gold/20 bg-ivory/98 backdrop-blur-md mt-3"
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
