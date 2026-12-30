import { useEffect, useRef, useState } from 'react'
import { BookOpen, Home, MapPin, UtensilsCrossed } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useLanguage } from '../../i18n/LanguageContext'

interface MobileBottomBarProps {
  onNavigate: (section: 'beranda' | 'menu' | 'cerita' | 'kontak') => void
}

const ITEMS = [
  { id: 'beranda', key: 'nav.home', icon: Home },
  { id: 'menu', key: 'nav.menu', icon: UtensilsCrossed },
  { id: 'cerita', key: 'nav.story', icon: BookOpen },
  { id: 'kontak', key: 'nav.contact', icon: MapPin },
] as const

export function MobileBottomBar({ onNavigate }: MobileBottomBarProps) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const [active, setActive] = useState<string>('beranda')
  const navLockUntil = useRef(0)

  useEffect(() => {
    const orderedIds = ['beranda', 'menu', 'pesanan', 'cerita', 'kontak']
    let frame = 0

    const updateActive = () => {
      frame = 0
      if (performance.now() < navLockUntil.current) return

      const scrollY = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      if (scrollY + window.innerHeight >= docHeight - 24) {
        setActive('kontak')
        return
      }

      const probe = scrollY + Math.min(window.innerHeight * 0.32, 260)
      let current = 'beranda'
      for (const id of orderedIds) {
        const node = document.getElementById(id)
        if (!node) continue
        if (node.offsetTop <= probe) current = id
      }
      setActive(current === 'pesanan' ? 'menu' : current)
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

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:hidden"
      role="navigation"
      aria-label={t('nav.mobileTitle')}
    >
      <nav className="glass-nav pointer-events-auto relative mx-auto max-w-md overflow-hidden rounded-2xl px-1.5 py-1.5">
        <ul className="grid grid-cols-4 items-center gap-0.5">
          {ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    navLockUntil.current = performance.now() + (reduced ? 80 : 900)
                    setActive(item.id)
                    onNavigate(item.id)
                    document.getElementById(item.id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
                  }}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative flex min-h-[44px] w-full flex-col items-center justify-center rounded-xl px-1 py-1.5 ${isActive ? 'text-chili' : 'text-charcoal/65'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="km-mobile-bottom-active"
                      transition={reduced ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-xl border border-chili/15 bg-chili/8"
                    />
                  )}
                  <Icon
                    className={`relative z-10 mb-0.5 h-[18px] w-[18px] ${isActive ? 'stroke-[2.2]' : 'stroke-[1.7]'}`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10 max-w-full truncate text-[10px] font-semibold leading-tight sm:text-[11px]">
                    {t(item.key)}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}