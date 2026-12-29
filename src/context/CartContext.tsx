import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react'
import { menuProducts, type MenuProduct } from '../data/kedaiMamaLia'

const STORAGE_KEY = 'kedai-mama-lia-cart'

interface StoredCartEntry {
  id: string
  quantity: number
}

export interface CartItem {
  product: MenuProduct
  quantity: number
}

export interface FlyingCartItem {
  key: number
  product: MenuProduct
  startX: number
  startY: number
  targetX: number
  targetY: number
}

/** Tightly-cropped transparent webp path matching `public/km/public/menu/` */
export function menuCutoutSrc(productId: string): string {
  const file = productId === 'es-cappuccino-cincau' ? 'es-capucino-cincau' : productId
  return `/km/public/menu/${file}.webp`
}

interface CartContextValue {
  items: CartItem[]
  totalCount: number
  /** Sum of priced items when every item has a confirmed price; otherwise null */
  totalPrice: number | null
  hasAllPrices: boolean
  isOpen: boolean
  lastAddedId: string | null
  flyingItems: FlyingCartItem[]
  basketBumpCount: number
  basketRef: RefObject<HTMLButtonElement | null>
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  addItem: (productId: string, sourceElement?: HTMLElement | null) => void
  updateQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const validIds = new Set(menuProducts.map((product) => product.id))
const productById = new Map(menuProducts.map((product) => [product.id, product]))

function readStoredCart(): StoredCartEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(
        (entry): entry is StoredCartEntry =>
          entry !== null &&
          typeof entry === 'object' &&
          typeof entry.id === 'string' &&
          validIds.has(entry.id) &&
          typeof entry.quantity === 'number' &&
          Number.isFinite(entry.quantity) &&
          entry.quantity > 0,
      )
      .map((entry) => ({ id: entry.id, quantity: Math.floor(entry.quantity) }))
  } catch {
    return []
  }
}

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<StoredCartEntry[]>(readStoredCart)
  const [isOpen, setIsOpen] = useState(false)
  const [lastAddedId, setLastAddedId] = useState<string | null>(null)
  const [flyingItems, setFlyingItems] = useState<FlyingCartItem[]>([])
  const [basketBumpCount, setBasketBumpCount] = useState(0)
  const feedbackTimer = useRef<number | undefined>(undefined)
  const flySeq = useRef(0)
  const basketRef = useRef<HTMLButtonElement | null>(null)
  const flyTimers = useRef<number[]>([])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    } catch {
      /* storage might be unavailable */
    }
  }, [entries])

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current)
      flyTimers.current.forEach((id) => window.clearTimeout(id))
      flyTimers.current = []
    }
  }, [])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), [])

  const addItem = useCallback((productId: string, sourceElement?: HTMLElement | null) => {
    const product = productById.get(productId)
    if (!product) return

    setEntries((prev) => {
      const existing = prev.find((item) => item.id === productId)
      if (existing) {
        return prev.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...prev, { id: productId, quantity: 1 }]
    })
    setLastAddedId(productId)
    if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current)
    feedbackTimer.current = window.setTimeout(() => setLastAddedId(null), 1200)

    // Launch flying product animation towards the floating woven basket
    if (typeof window !== 'undefined') {
      const originNode = sourceElement ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
      const originRect = originNode?.getBoundingClientRect()
      const startX = originRect && (originRect.width > 0 || originRect.height > 0)
        ? originRect.left + originRect.width / 2
        : window.innerWidth / 2
      const startY = originRect && (originRect.width > 0 || originRect.height > 0)
        ? originRect.top + originRect.height / 2
        : window.innerHeight / 2

      const basketRect = basketRef.current?.getBoundingClientRect()
      const targetX = basketRect
        ? basketRect.left + basketRect.width / 2
        : window.innerWidth - 64
      const targetY = basketRect
        ? basketRect.top + basketRect.height * 0.48
        : window.innerHeight - 64

      const key = ++flySeq.current
      setFlyingItems((prev) => [...prev, { key, product, startX, startY, targetX, targetY }])

      const t = window.setTimeout(() => {
        setFlyingItems((prev) => prev.filter((item) => item.key !== key))
        setBasketBumpCount((c) => c + 1)
      }, 690)
      flyTimers.current.push(t)
    }
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setEntries((prev) => prev.filter((item) => item.id !== productId))
      return
    }
    setEntries((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item)),
    )
  }, [])

  const removeItem = useCallback((productId: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== productId))
  }, [])

  const clearCart = useCallback(() => setEntries([]), [])

  const value = useMemo<CartContextValue>(() => {
    const items: CartItem[] = entries
      .map((entry) => {
        const product = productById.get(entry.id)
        return product ? { product, quantity: entry.quantity } : null
      })
      .filter((item): item is CartItem => item !== null)

    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)
    const hasAllPrices =
      items.length > 0 && items.every((item) => typeof item.product.price === 'number')
    const totalPrice = hasAllPrices
      ? items.reduce((sum, item) => sum + (item.product.price ?? 0) * item.quantity, 0)
      : null

    return {
      items,
      totalCount,
      totalPrice,
      hasAllPrices,
      isOpen,
      lastAddedId,
      flyingItems,
      basketBumpCount,
      basketRef,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }
  }, [entries, isOpen, lastAddedId, flyingItems, basketBumpCount, openCart, closeCart, toggleCart, addItem, updateQuantity, removeItem, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
