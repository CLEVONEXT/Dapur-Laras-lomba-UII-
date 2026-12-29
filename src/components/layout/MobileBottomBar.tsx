import { useEffect, useState } from 'react'
import { BookOpen, Home, MapPin, UtensilsCrossed } from 'lucide-react'
import { motion } from 'motion/react'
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
  const [active, setActive] = useState<string>('beranda')

  useEffect(() => {
    const ids = ITEMS.map((item) => item.id)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
    )
    ids.forEach((id) => {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] md:hidden"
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
                    setActive(item.id)
                    onNavigate(item.id)
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative flex w-full flex-col items-center justify-center rounded-xl px-1 py-1.5 ${isActive ? 'text-chili' : 'text-charcoal/65'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="km-mobile-bottom-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl border border-chili/15 bg-chili/8"
                    />
                  )}
                  <Icon
                    className={`relative z-10 mb-0.5 h-[18px] w-[18px] ${isActive ? 'stroke-[2.2]' : 'stroke-[1.7]'}`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10 max-w-full truncate text-[9px] font-semibold leading-tight">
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