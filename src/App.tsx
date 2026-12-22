import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { type SambalProduct } from './data/sambal'
import { SplashScreen } from './components/ui/SplashScreen'
import { SearchOverlay } from './components/ui/SearchOverlay'
import { Navbar } from './components/layout/Navbar'
import { MobileBottomBar } from './components/layout/MobileBottomBar'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { PairingStrip } from './components/sections/PairingStrip'
import { SambalExplorer } from './components/sections/SambalExplorer'
import { RegionalStory } from './components/sections/RegionalStory'
import { FlavorDiscovery } from './components/sections/FlavorDiscovery'
import { BrandValues } from './components/sections/BrandValues'
import { GallerySection } from './components/sections/GallerySection'
import { ContactSection } from './components/sections/ContactSection'
import { SambalDetail } from './components/product/SambalDetail'
import { CartDrawer, type CartItem } from './components/ui/CartDrawer'

const SECTION_IDS = [
  'beranda',
  'jelajahi',
  'cerita',
  'karakter-rasa',
  'tentang',
  'galeri',
  'kontak',
]

export default function App() {
  const [showSplash, setShowSplash] = useState(() => {
    try {
      return sessionStorage.getItem('dapur-laras-splash-seen') !== '1'
    } catch {
      return true
    }
  })
  const [activeSection, setActiveSection] = useState('beranda')
  const [selectedSambal, setSelectedSambal] = useState<SambalProduct | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const closeSambalDetail = useCallback(() => setSelectedSambal(null), [])

  const addToCart = (sambal: SambalProduct, quantity = 1) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.sambal.id === sambal.id)
      if (existing) {
        return current.map((item) =>
          item.sambal.id === sambal.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...current, { sambal, quantity }]
    })
  }

  const changeCartQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((current) => current.filter((item) => item.sambal.id !== id))
      return
    }
    setCartItems((current) =>
      current.map((item) =>
        item.sambal.id === id ? { ...item, quantity } : item
      )
    )
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  const handleSplashComplete = () => {
    setShowSplash(false)
    try {
      sessionStorage.setItem('dapur-laras-splash-seen', '1')
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  // Keyboard shortcut Ctrl+K / Cmd+K to open search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    const visibilityMap = new Map<string, number>()

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibilityMap.set(id, entry.isIntersecting ? entry.intersectionRatio : 0)
          })

          let bestId = activeSection
          let bestRatio = 0
          visibilityMap.forEach((ratio, sectionId) => {
            if (ratio > bestRatio) {
              bestRatio = ratio
              bestId = sectionId
            }
          })
          if (bestRatio > 0) {
            setActiveSection(bestId)
          }
        },
        {
          rootMargin: '-20% 0px -45% 0px',
          threshold: [0, 0.15, 0.35, 0.6],
        }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

        <Navbar
          activeSection={activeSection}
          onOpenSearch={() => setSearchOpen(true)}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1">
          <HeroSection />
          <PairingStrip onSelectSambal={setSelectedSambal} />
          <SambalExplorer
            onSelectSambal={setSelectedSambal}
            onAddToCart={(sambal) => {
              addToCart(sambal)
              setCartOpen(true)
            }}
          />
          <RegionalStory />
          <FlavorDiscovery
            onSelectSambal={setSelectedSambal}
            onAddToCart={(sambal) => {
              addToCart(sambal)
              setCartOpen(true)
            }}
          />
          <BrandValues />
          <GallerySection />
          <ContactSection />
        </main>

        <Footer />

        {/* Mobile Glassmorphic Nusantara Bottom Bar */}
        <MobileBottomBar activeSection={activeSection} />

        {/* Global Search Overlay */}
        <SearchOverlay
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectSambal={setSelectedSambal}
        />

        {/* Product Detail Spotlight Modal */}
        <SambalDetail
          sambal={selectedSambal}
          onClose={closeSambalDetail}
          onAddToCart={(sambal, quantity) => {
            addToCart(sambal, quantity)
            setSelectedSambal(null)
            setCartOpen(true)
          }}
        />

        <CartDrawer
          isOpen={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onQuantityChange={changeCartQuantity}
          onRemove={(id) =>
            setCartItems((current) =>
              current.filter((item) => item.sambal.id !== id)
            )
          }
        />
      </div>
    </MotionConfig>
  )
}
