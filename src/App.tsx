import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import SiteNavbar from './components/layout/SiteNavbar'
import SiteFooter from './components/layout/SiteFooter'
import { MobileBottomBar } from './components/layout/MobileBottomBar'
import HenselSplash from './components/splash/HenselSplash'
import Hero from './components/sections/Hero'
import OrderPicker from './components/sections/OrderPicker'
import Showcase from './components/showcase/Showcase'
import { ContactSection, StorySection } from './components/sections/StoryAndContact'
import { LanguageProvider } from './i18n/LanguageContext'
import { CartProvider } from './context/CartContext'
import { CartDrawer } from './components/ui/CartDrawer'
import { FloatingBasket } from './components/ui/FloatingBasket'
import { productIndexById } from './data/kedaiMamaLia'

type NavSection = 'beranda' | 'menu' | 'cerita' | 'kontak'

export default function App() {
  const [activeProduct, setActiveProduct] = useState(0)
  const [detailOpen, setDetailOpen] = useState(false)

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const navigateToProduct = useCallback((productId: string, section?: NavSection | 'story' | 'contact') => {
    if (section === 'story') section = 'cerita'
    if (section === 'contact') section = 'kontak'
    if (!productId || !section) return
    const index = productIndexById.get(productId)
    if (typeof index === 'number') setActiveProduct(index)
  }, [])

  const openDetail = useCallback((productId: string) => {
    const index = productIndexById.get(productId)
    if (typeof index !== 'number') return
    setActiveProduct(index)
    setDetailOpen(true)
  }, [])

  const selectHeroProduct = useCallback((productId: string) => {
    const index = productIndexById.get(productId)
    if (typeof index === 'number') setActiveProduct(index)
  }, [])

  return (
    <LanguageProvider>
      <CartProvider>
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen bg-ivory text-charcoal">
            <HenselSplash />
            <SiteNavbar onNavigateToProduct={navigateToProduct} onOpenDetail={openDetail} />
            <main>
              <Hero onSelectProduct={selectHeroProduct} />
              <Showcase
                activeIndex={activeProduct}
                onActiveIndexChange={setActiveProduct}
                detailOpen={detailOpen}
                onDetailOpenChange={setDetailOpen}
              />
              <OrderPicker onOpenDetail={openDetail} />
              <StorySection />
              <ContactSection />
            </main>
            <SiteFooter />
            <MobileBottomBar onNavigate={(section) => navigateToProduct('', section)} />
            <FloatingBasket />
            <CartDrawer />
          </div>
        </MotionConfig>
      </CartProvider>
    </LanguageProvider>
  )
}