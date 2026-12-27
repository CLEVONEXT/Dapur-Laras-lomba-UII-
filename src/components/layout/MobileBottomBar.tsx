import { BookOpen, Flame, Home, MapPin, ShoppingBag } from 'lucide-react'
import { motion } from 'motion/react'
import { useLanguage } from '../../i18n/LanguageContext'

interface MobileBottomBarProps {
  activeSection: string
}

export function MobileBottomBar({ activeSection }: MobileBottomBarProps) {
  const { t } = useLanguage()
  const bottomItems = [
    { id: 'beranda', label: t('nav.collection') === 'Collection' ? 'Home' : 'Rumah', href: '#beranda', icon: Home },
    { id: 'koleksi', label: t('nav.collection'), href: '#koleksi', icon: ShoppingBag },
    { id: 'cerita', label: t('nav.story'), href: '#cerita', icon: BookOpen },
    { id: 'keunggulan', label: t('nav.why'), href: '#keunggulan', icon: Flame },
    { id: 'lokasi', label: t('nav.location'), href: '#lokasi', icon: MapPin },
  ]

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] md:hidden"
      role="navigation"
      aria-label={t('nav.mobileTitle')}
    >
      <nav className="glass-nav pointer-events-auto relative mx-auto max-w-md overflow-hidden rounded-2xl px-1.5 py-1.5">
        <ul className="grid grid-cols-5 items-center gap-0.5">
          {bottomItems.map((item) => {
            const Icon = item.icon
            const isActive =
              activeSection === item.id ||
              (item.id === 'cerita' && activeSection === 'story') ||
              (item.id === 'keunggulan' && (activeSection === 'values' || activeSection === 'packaging'))
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`relative flex flex-col items-center justify-center rounded-xl px-1 py-1.5 ${isActive ? 'text-chili' : 'text-charcoal/65 hover:text-charcoal'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-bottom-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl border border-chili/15 bg-chili/8"
                    />
                  )}
                  <Icon
                    className={`relative z-10 mb-0.5 h-[18px] w-[18px] ${isActive ? 'stroke-[2.2]' : 'stroke-[1.7]'
                      }`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10 max-w-full truncate text-[9px] font-semibold leading-tight">
                    {item.label}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
