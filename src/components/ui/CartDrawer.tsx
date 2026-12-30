import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatRupiah, useCart } from '../../context/CartContext'
import { localizedProduct, type MenuProduct } from '../../data/kedaiMamaLia'
import { whatsappHref } from '../../data/siteConfig'
import { useLanguage } from '../../i18n/LanguageContext'

const cropStyle = (crop: MenuProduct['crop']) => ({
  left: `${(-crop.x / crop.w) * 100}%`,
  top: `${(-crop.y / crop.h) * 100}%`,
  width: `${100 / crop.w}%`,
  height: `${100 / crop.h}%`,
})

const cropAspect = (crop: MenuProduct['crop']) => (crop.w * 1414) / (crop.h * 2000)

export function CartDrawer() {
  const { items, totalCount, totalPrice, hasAllPrices, isOpen, closeCart, updateQuantity, removeItem } =
    useCart()
  const { language } = useLanguage()
  const reduced = Boolean(useReducedMotion())
  const isId = language === 'id'
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Lock background scroll & close on Escape
  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, closeCart])

  const whatsappUrl = useMemo(() => {
    if (items.length === 0) return null

    const header = isId
      ? 'Halo, saya ingin memesan makanan berikut:'
      : 'Hello, I would like to order the following items:'

    const lines = items.map(({ product, quantity }, idx) => {
      const hasPrice = typeof product.price === 'number'
      const unitLine = hasPrice
        ? `   ${isId ? 'Harga' : 'Price'}: ${formatRupiah(product.price as number)}`
        : `   ${isId ? 'Harga' : 'Price'}: ${isId ? 'Menunggu konfirmasi' : 'To be confirmed'}`
      const subLine = hasPrice
        ? `\n   Subtotal: ${formatRupiah((product.price as number) * quantity)}`
        : ''
      return `${idx + 1}. ${product.name}\n   ${isId ? 'Jumlah' : 'Qty'}: ${quantity}\n${unitLine}${subLine}`
    })

    const totalLine = hasAllPrices && totalPrice !== null
      ? `\n\n${isId ? 'Total Pesanan' : 'Order Total'}: ${formatRupiah(totalPrice)}`
      : ''

    const footer = isId
      ? '\n\nMohon informasi lebih lanjut mengenai pesanan saya. Terima kasih.'
      : '\n\nPlease share further information about my order. Thank you.'

    return whatsappHref(`${header}\n\n${lines.join('\n\n')}${totalLine}${footer}`)
  }, [items, hasAllPrices, totalPrice, isId])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.08 : 0.22 }}
          onClick={closeCart}
          className="fixed inset-0 z-[80] bg-espresso/65 backdrop-blur-sm"
        >
          <motion.aside
            initial={reduced ? { opacity: 0 } : isDesktop ? { x: '100%' } : { y: '100%' }}
            animate={reduced ? { opacity: 1 } : isDesktop ? { x: 0 } : { y: 0 }}
            exit={reduced ? { opacity: 0 } : isDesktop ? { x: '100%' } : { y: '100%' }}
            transition={{ duration: reduced ? 0.1 : 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="absolute inset-x-0 bottom-0 flex h-[min(88dvh,700px)] w-full flex-col overflow-hidden rounded-t-[1.75rem] border-t border-ivory/20 bg-espresso text-charcoal shadow-[0_-24px_70px_-30px_rgb(20_15_12/68%)] md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[min(94vw,430px)] md:rounded-none md:border-l md:border-t-0 md:shadow-[-24px_0_70px_-30px_rgb(20_15_12/60%)]"
          >
            {/* Mobile bottom-sheet grab handle */}
            <div className="relative z-10 flex justify-center bg-espresso/82 pt-2.5 md:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-ivory/35" />
            </div>
            {/* Woven rattan background matching the floating basket */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
              <img
                src="/images/basket-weave-bg.jpg"
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-espresso/28" />
            </div>

            {/* Header */}
            <header className="relative z-10 flex items-center justify-between gap-4 border-b border-ivory/18 bg-espresso/82 px-5 pb-4 pt-3 text-ivory backdrop-blur-md md:py-5 md:px-6">
              <div>
                <p className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.2em] text-[#f0c28a]">
                  {isId ? 'Keranjang belanja' : 'Shopping cart'}
                </p>
                <h2
                  id="cart-drawer-title"
                  className="mt-1 font-display text-[1.95rem] font-semibold leading-none tracking-[-0.02em] text-ivory"
                >
                  {isId ? 'Pesanan Anda' : 'Your Order'}{' '}
                  {totalCount > 0 && (
                    <span className="font-mono text-sm font-medium text-[#f0c28a]">({totalCount})</span>
                  )}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label={isId ? 'Tutup keranjang' : 'Close cart'}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory hover:border-[#f0c28a] hover:bg-ivory/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            {/* Body */}
            <div className="relative z-10 flex-1 overflow-y-auto px-4 py-5 sm:px-5">
              {items.length === 0 ? (
                <div className="flex h-full min-h-[18rem] items-center justify-center">
                  <div className="flex w-full max-w-[320px] flex-col items-center rounded-3xl border border-brown/20 bg-paper/95 px-6 py-8 text-center shadow-[0_18px_40px_-20px_rgb(0_0_0/55%)]">
                    <span className="mb-4 grid h-16 w-16 place-items-center rounded-full border border-brown/14 bg-ivory text-chili">
                      <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-charcoal">
                      {isId ? 'Keranjang masih kosong' : 'Your cart is empty'}
                    </h3>
                    <p className="mb-6 mt-2 max-w-[26ch] text-sm leading-6 text-brown">
                      {isId
                        ? 'Pilih makanan atau minuman favoritmu, lalu tambahkan ke keranjang.'
                        : 'Choose your favourite dishes or drinks and add them to your cart.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        closeCart()
                        document.getElementById('pesanan')?.scrollIntoView({
                          behavior: reduced ? 'auto' : 'smooth',
                          block: 'start',
                        })
                      }}
                      className="brand-button"
                    >
                      {isId ? 'Pilih Menu' : 'Browse Menu'}
                    </button>
                  </div>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map(({ product, quantity }) => {
                    const copy = localizedProduct(product, language)
                    const hasPrice = typeof product.price === 'number'
                    return (
                      <li
                        key={product.id}
                        className="flex gap-3.5 rounded-2xl border border-brown/20 bg-paper/95 p-3 shadow-[0_10px_24px_-12px_rgb(0_0_0/50%)]"
                      >
                        {/* Thumbnail */}
                        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-brown/14 bg-[url('/background_kayu_01.png')] bg-cover bg-center p-2">
                          <div className="absolute inset-0 bg-espresso/20" aria-hidden="true" />
                          <div
                            className="relative z-10 h-full w-full"
                            style={{ containerType: 'size' }}
                          >
                            <div
                              className="relative m-auto overflow-hidden"
                              style={{
                                width: 'min(100cqw, calc(100cqh * var(--ar, 1)))',
                                aspectRatio: 'var(--ar, 1)',
                                ['--ar' as string]: cropAspect(product.crop),
                              }}
                            >
                              <div className="km-crop-slot" style={cropStyle(product.crop)}>
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="block h-full w-full object-contain"
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Details */}
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-chili">
                                {copy.origin ?? (product.category === 'makanan' ? (isId ? 'Makanan' : 'Food') : (isId ? 'Minuman' : 'Drinks'))}
                              </p>
                              <h3 className="mt-0.5 truncate font-display text-[1.28rem] font-semibold leading-tight text-charcoal">
                                {product.name}
                              </h3>
                              <p className="mt-0.5 text-[0.72rem] text-brown">
                                {hasPrice
                                  ? `${formatRupiah(product.price as number)} / ${isId ? 'porsi' : 'item'}`
                                  : isId
                                    ? 'Harga sesuai konfirmasi'
                                    : 'Price upon confirmation'}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(product.id)}
                              aria-label={`${isId ? 'Hapus' : 'Remove'} ${product.name}`}
                              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-brown/60 hover:bg-chili/10 hover:text-chili md:h-8 md:w-8"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-3">
                            <div className="inline-flex items-center rounded-full border border-brown/20 bg-ivory/70">
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, quantity - 1)}
                                aria-label={`${isId ? 'Kurangi jumlah' : 'Decrease quantity'} ${product.name}`}
                                className="grid h-9 w-9 place-items-center rounded-full text-charcoal hover:bg-sand/50 md:h-8 md:w-8"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="min-w-[1.8rem] text-center font-mono text-xs font-semibold">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, quantity + 1)}
                                aria-label={`${isId ? 'Tambah jumlah' : 'Increase quantity'} ${product.name}`}
                                className="grid h-9 w-9 place-items-center rounded-full text-charcoal hover:bg-sand/50 md:h-8 md:w-8"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <p className="text-right font-mono text-xs font-semibold text-charcoal">
                              {hasPrice
                                ? formatRupiah((product.price as number) * quantity)
                                : `${quantity}×`}
                            </p>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <footer className="relative z-10 border-t border-ivory/18 bg-espresso/88 px-5 pb-[max(1.15rem,env(safe-area-inset-bottom,0px))] pt-4 text-ivory backdrop-blur-md md:px-6 md:py-5">
                <div className="mb-1.5 flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium text-ivory/85">
                    {isId ? 'Total Pesanan' : 'Order Total'}
                  </span>
                  <strong className="font-mono text-base font-bold text-[#f0c28a]">
                    {hasAllPrices && totalPrice !== null
                      ? formatRupiah(totalPrice)
                      : isId
                        ? 'Konfirmasi via WA'
                        : 'Confirm via WA'}
                  </strong>
                </div>
                {!hasAllPrices && (
                  <p className="mb-4 text-[0.7rem] leading-5 text-ivory/75">
                    {isId
                      ? 'Total harga akan dikonfirmasi langsung oleh pemilik kedai melalui WhatsApp.'
                      : 'The final total will be confirmed directly via WhatsApp.'}
                  </p>
                )}
                <a
                  href={whatsappUrl ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (!whatsappUrl) return
                  }}
                  className="brand-button mt-3 w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{isId ? 'Pesan via WhatsApp' : 'Order via WhatsApp'}</span>
                </a>
              </footer>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
