import { BookOpen, Compass, Flame, Home, MessageCircle } from 'lucide-react'
import { motion } from 'motion/react'

interface MobileBottomBarProps {
  activeSection: string
}

const bottomItems = [
  { id: 'beranda', label: 'Beranda', href: '#beranda', icon: Home },
  { id: 'jelajahi', label: 'Sambal', href: '#jelajahi', icon: Flame },
  { id: 'karakter-rasa', label: 'Rasa', href: '#karakter-rasa', icon: Compass },
  { id: 'cerita', label: 'Cerita', href: '#cerita', icon: BookOpen },
  { id: 'kontak', label: 'Kontak', href: '#kontak', icon: MessageCircle },
]

export function MobileBottomBar({ activeSection }: MobileBottomBarProps) {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pointer-events-none"
      role="navigation"
      aria-label="Navigasi cepat bawah"
    >
      <nav className="pointer-events-auto glass-nusantara rounded-2xl px-1.5 py-1.5 max-w-md mx-auto relative overflow-hidden">
        {/* Subtle Nusantara gold hairline at top edge */}
        <div className="nusantara-hairline w-full opacity-55 mb-1" aria-hidden="true" />

        <ul className="grid grid-cols-5 items-center gap-0.5">
          {bottomItems.map((item) => {
            const Icon = item.icon
            const isActive =
              activeSection === item.id ||
              (item.id === 'cerita' && (activeSection === 'tentang' || activeSection === 'galeri'))

            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-chili ${
                    isActive ? 'text-chili' : 'text-charcoal/70 hover:text-charcoal'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-bottom-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-chili/10 border border-chili/20"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-[18px] h-[18px] mb-0.5 transition-transform ${
                      isActive ? 'scale-110 stroke-[2.2]' : 'stroke-[1.75]'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`relative z-10 text-[10px] leading-tight tracking-tight ${
                      isActive ? 'font-bold' : 'font-medium'
                    }`}
                  >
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
