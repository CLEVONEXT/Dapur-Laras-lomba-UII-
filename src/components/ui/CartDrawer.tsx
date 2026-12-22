import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import {
  brandConfig,
  formatRupiah,
  SIMULATED_PRICE,
  type SambalProduct,
} from '../../data/sambal'

export interface CartItem {
  sambal: SambalProduct
  quantity: number
}

interface CartDrawerProps {
  isOpen: boolean
  items: CartItem[]
  onClose: () => void
  onQuantityChange: (id: string, quantity: number) => void
  onRemove: (id: string) => void
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onQuantityChange,
  onRemove,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const subtotal = items.reduce(
    (total, item) => total + SIMULATED_PRICE * item.quantity,
    0
  )

  const checkoutMessage = [
    `Halo ${brandConfig.name}, saya tertarik memesan:`,
    ...items.map(
      (item) =>
        `- ${item.sambal.name} x${item.quantity} (perkiraan ${formatRupiah(
          SIMULATED_PRICE * item.quantity
        )})`
    ),
    `Perkiraan total: ${formatRupiah(subtotal)}`,
    'Mohon konfirmasi ketersediaan, harga, dan ongkos kirim.',
  ].join('\n')

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] bg-charcoal/55 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="absolute right-0 top-0 h-full w-full max-w-md bg-ivory border-l border-gold/30 shadow-2xl flex flex-col"
          >
            <header className="h-20 px-5 sm:px-7 border-b border-gold/25 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-terracotta font-semibold">
                  Pesanan Konsep
                </p>
                <h2 id="cart-title" className="font-display text-2xl text-charcoal">
                  Keranjang Saya
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup keranjang"
                className="w-10 h-10 rounded-full border border-gold/35 flex items-center justify-center hover:bg-sand transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6">
              {items.length === 0 ? (
                <div className="h-full min-h-72 flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 rounded-full bg-sand flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-display text-xl text-charcoal mb-2">
                    Keranjang masih kosong
                  </h3>
                  <p className="text-sm text-charcoal/65 max-w-xs mb-6">
                    Jelajahi ragam sambal dan tambahkan varian yang paling sesuai dengan selera Anda.
                  </p>
                  <a
                    href="#jelajahi"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full bg-chili text-ivory text-sm font-semibold"
                  >
                    Jelajahi Sambal
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-gold/20">
                  {items.map(({ sambal, quantity }) => (
                    <li key={sambal.id} className="py-5 flex gap-4 first:pt-0">
                      <div className="w-20 h-20 shrink-0 overflow-hidden border border-gold/20 bg-sand">
                        <img
                          src={sambal.image}
                          alt={sambal.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-3">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-terracotta">
                              {sambal.origin}
                            </p>
                            <h3 className="font-display text-lg text-charcoal">
                              {sambal.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(sambal.id)}
                            aria-label={`Hapus ${sambal.name}`}
                            className="w-8 h-8 text-charcoal/50 hover:text-chili"
                          >
                            <Trash2 className="w-4 h-4 mx-auto" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-gold/35 rounded-full">
                            <button
                              type="button"
                              onClick={() => onQuantityChange(sambal.id, quantity - 1)}
                              aria-label={`Kurangi ${sambal.name}`}
                              className="w-8 h-8 flex items-center justify-center"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onQuantityChange(sambal.id, quantity + 1)}
                              aria-label={`Tambah ${sambal.name}`}
                              className="w-8 h-8 flex items-center justify-center"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="text-sm font-semibold text-charcoal">
                            {formatRupiah(SIMULATED_PRICE * quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-gold/25 bg-sand/45 px-5 sm:px-7 py-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-charcoal/70">Subtotal</span>
                  <strong className="font-display text-xl text-charcoal">
                    {formatRupiah(subtotal)}
                  </strong>
                </div>
                <div className="mb-2 flex items-center justify-between border-t border-terracotta/20 pt-2">
                  <span className="text-sm font-semibold text-charcoal">Perkiraan total</span>
                  <strong className="font-display text-xl text-charcoal">
                    {formatRupiah(subtotal)}
                  </strong>
                </div>
                <p className="mb-4 text-[10px] text-charcoal/60">
                  Harga simulasi. Konfirmasi harga resmi, stok, dan ongkos kirim sebelum pembayaran.
                </p>
                {brandConfig.whatsappNumber ? (
                  <a
                    href={`https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent(checkoutMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 rounded-full bg-chili text-ivory flex items-center justify-center text-sm font-semibold hover:bg-terracotta transition-colors"
                  >
                    Lanjut ke WhatsApp
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full h-12 rounded-full bg-terracotta/70 text-ivory text-sm font-semibold disabled:cursor-not-allowed"
                  >
                    WhatsApp Menunggu Konfirmasi
                  </button>
                )}
              </footer>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
