import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { type SambalProduct } from './data/sambal'
import { LanguageProvider } from './i18n/LanguageContext'
import { SearchOverlay } from './components/ui/SearchOverlay'
import { Navbar } from './components/layout/Navbar'
import { MobileBottomBar } from './components/layout/MobileBottomBar'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { ProductCollection } from './components/sections/ProductCollection'
import { StorySection } from './components/sections/StorySection'
import { WhySection } from './components/sections/WhySection'
import { ServingSection } from './components/sections/ServingSection'
import { PackagingSection } from './components/sections/PackagingSection'
import { MapSection } from './components/sections/MapSection'
import { ContactSection } from './components/sections/ContactSection'
import { CartDrawer, type CartItem } from './components/ui/CartDrawer'
import SplashScreen from './components/splash/SplashScreen'

const Showcase = lazy(() => import('./components/sections/Showcase'))
const SambalDetail = lazy(() =>
  import('./components/product/SambalDetail').then((module) => ({
    default: module.SambalDetail,
  })),
)

const SECTION_IDS = [
  'beranda',
  'koleksi',
  'pengalaman',
  'cerita',
  'keunggulan',
  'pengiriman',
  'lokasi',
  'kontak',
]

function Website() {
  const [activeSection, setActiveSection] = useState('beranda')
  const [selectedSambal, setSelectedSambal] = useState<SambalProduct | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [splashOpen, setSplashOpen] = useState(() => {
    try {
      return !sessionStorage.getItem('dapurLarasIntroSeen')
    } catch {
      return true
    }
  })
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [showBackToTop, setShowBackToTop] = useState(false)
  const showcaseRef = useRef<HTMLDivElement>(null)
  const [loadShowcase, setLoadShowcase] = useState(false)

  const closeSambalDetail = useCallback(() => setSelectedSambal(null), [])

  const addToCart = (sambal: SambalProduct, quantity = 1, openDrawer = false) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.sambal.id === sambal.id)
      if (existing) {
        return current.map((item) =>
          item.sambal.id === sambal.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }
      return [...current, { sambal, quantity }]
    })
    if (openDrawer) setCartOpen(true)
  }

  const changeCartQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((current) => current.filter((item) => item.sambal.id !== id))
      return
    }
    setCartItems((current) =>
      current.map((item) => (item.sambal.id === id ? { ...item, quantity } : item)),
    )
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((previous) => !previous)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    const visibilityMap = new Map<string, number>()

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id)
      if (!element) return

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
          if (bestRatio > 0) setActiveSection(bestId)
        },
        {
          rootMargin: '-18% 0px -48% 0px',
          threshold: [0, 0.12, 0.3, 0.6],
        },
      )
      observer.observe(element)
      observers.push(observer)
    })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [])

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 400)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  useEffect(() => {
    const element = showcaseRef.current
    if (!element) return
    if (!('IntersectionObserver' in window)) {
      setLoadShowcase(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadShowcase(true)
          observer.disconnect()
        }
      },
      { rootMargin: '500px 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <SplashScreen onFinished={() => setSplashOpen(false)} />
      <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
        <Navbar
          activeSection={activeSection}
          onOpenSearch={() => setSearchOpen(true)}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1">
          <HeroSection />
          <ProductCollection
            onDetail={setSelectedSambal}
            onAddToCart={(product) => addToCart(product, 1, true)}
          />
          <div
            ref={showcaseRef}
            id="pengalaman"
            className="bg-charcoal"
          >
            {loadShowcase ? (
              <Suspense fallback={<div className="min-h-[96rem] lg:min-h-[92rem]" />}>
                <Showcase
                  onDetail={setSelectedSambal}
                  onAddToCart={(product) => addToCart(product, 1, true)}
                  paused={searchOpen || cartOpen || Boolean(selectedSambal) || splashOpen}
                />
              </Suspense>
            ) : (
              <div aria-hidden="true" className="min-h-[96rem] lg:min-h-[92rem]" />
            )}
          </div>
          <StorySection />
          <WhySection />
          <ServingSection />
          <PackagingSection />
          <MapSection />
          <ContactSection />
        </main>

        <Footer />
        <MobileBottomBar activeSection={activeSection} />

        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0.8, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 12 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-24 right-4 z-50 grid h-12 w-12 place-items-center rounded-full border border-white/55 bg-chili text-paper shadow-lift backdrop-blur-md hover:bg-chili-dark md:bottom-6 md:right-6"
              aria-label="Kembali ke atas"
              title="Kembali ke atas"
            >
              <ArrowUp className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        <SearchOverlay
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectSambal={setSelectedSambal}
        />

        {selectedSambal && (
          <Suspense fallback={null}>
            <SambalDetail
              sambal={selectedSambal}
              onClose={closeSambalDetail}
              onAddToCart={(sambal, quantity) => {
                addToCart(sambal, quantity)
                setSelectedSambal(null)
                setCartOpen(true)
              }}
            />
          </Suspense>
        )}

        <CartDrawer
          isOpen={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onQuantityChange={changeCartQuantity}
          onRemove={(id) =>
            setCartItems((current) => current.filter((item) => item.sambal.id !== id))
          }
        />
      </div>
    </MotionConfig>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <Website />
    </LanguageProvider>
  )
}
