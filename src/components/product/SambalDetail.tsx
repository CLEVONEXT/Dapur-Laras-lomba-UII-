import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Flame,
  Info,
  MapPin,
  MessageCircle,
  Minus,
  Package,
  Plus,
  Scale,
  ShoppingBag,
  X,
} from 'lucide-react'
import {
  brandConfig,
  formatRupiah,
  SIMULATED_PRICE,
  type SambalProduct,
} from '../../data/sambal'

interface SambalDetailProps {
  sambal: SambalProduct | null
  onClose: () => void
  onAddToCart: (sambal: SambalProduct, quantity: number) => void
}

export function SambalDetail({ sambal, onClose, onAddToCart }: SambalDetailProps) {
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (!sambal) return
    setQuantity(1)
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [sambal, onClose])

  return (
    <AnimatePresence>
      {sambal && (
        <motion.div
          key="sambal-spotlight-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spotlight-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-charcoal/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-ivory text-charcoal shadow-2xl overflow-hidden my-auto max-h-[92vh] overflow-y-auto border border-gold/30"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail sambal"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-ivory/90 backdrop-blur-sm border border-gold/30 flex items-center justify-center text-charcoal hover:bg-sand transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Photo Column */}
              <div className="md:col-span-5 bg-sand">
                <div className="aspect-[4/3] md:aspect-auto md:h-full w-full overflow-hidden">
                  <img
                    src={sambal.image}
                    alt={`${sambal.name} — ${sambal.origin}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Editorial Detail Column */}
              <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-chili font-semibold">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {sambal.origin} · {sambal.island}
                    </span>
                  </div>

                  <h2
                    id="spotlight-title"
                    className="font-display text-3xl sm:text-4xl font-normal text-charcoal mb-1.5"
                  >
                    {sambal.name}
                  </h2>
                  <p className="font-display italic text-base text-terracotta mb-5">
                    {sambal.subtitle}
                  </p>

                  {/* Flavor Tags & Heat */}
                  <div className="flex flex-wrap items-center gap-2 pb-5 mb-5 border-b border-gold/25">
                    <div className="inline-flex items-center gap-1 mr-2 px-2.5 py-1 bg-sand rounded-full">
                      <span className="text-[11px] font-semibold text-charcoal/80 mr-1">
                        Pedas:
                      </span>
                      {[1, 2, 3, 4, 5].map((idx) => (
                        <Flame
                          key={idx}
                          className={`w-3 h-3 ${
                            idx <= sambal.heatLevel
                              ? 'text-chili fill-chili/85'
                              : 'text-charcoal/20'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    {sambal.flavorProfile.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium bg-sand/70 text-charcoal border border-gold/20 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed mb-3">
                    {sambal.description}
                  </p>
                  <p className="text-sm text-charcoal/70 italic leading-relaxed mb-6">
                    {sambal.culinaryNote}
                  </p>

                  {/* Main Ingredients */}
                  <div className="mb-6">
                    <h3 className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-semibold mb-2.5">
                      Bahan Utama Khas Daerah
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {sambal.ingredients.map((ing) => (
                        <li
                          key={ing}
                          className="text-xs px-3 py-1.5 bg-ivory border border-gold/30 text-charcoal/85 rounded-sm"
                        >
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Verified Business Metadata (Honest placeholders if null) */}
                  <div className="grid grid-cols-2 gap-3 p-4 bg-sand/60 border border-gold/20 mb-6 text-xs">
                    <div className="flex items-start gap-2">
                      <Package className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <span className="block uppercase tracking-wider text-[10px] text-charcoal/60">
                          Kemasan
                        </span>
                        <span className="font-medium text-charcoal">
                          {sambal.packaging ?? 'Menunggu konfirmasi'}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Scale className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <span className="block uppercase tracking-wider text-[10px] text-charcoal/60">
                          Berat Bersih &amp; Harga
                        </span>
                        <span className="font-medium text-charcoal">
                          {sambal.weight && sambal.price
                            ? `${sambal.weight} · ${sambal.price}`
                            : 'Info via kontak resmi'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ordering CTA */}
                <div className="flex flex-col gap-4 pt-4 border-t border-gold/25">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-terracotta">
                        Perkiraan harga / jar
                      </span>
                      <strong className="font-display text-2xl text-charcoal">
                        {formatRupiah(SIMULATED_PRICE)}
                      </strong>
                      <span className="ml-2 text-[10px] text-charcoal/55">harga simulasi</span>
                    </div>
                    <div className="inline-flex items-center rounded-full border border-gold/35 bg-sand/40">
                      <button
                        type="button"
                        onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                        aria-label="Kurangi jumlah produk"
                        className="flex h-10 w-10 items-center justify-center text-charcoal hover:text-chili"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold" aria-live="polite">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((current) => current + 1)}
                        aria-label="Tambah jumlah produk"
                        className="flex h-10 w-10 items-center justify-center text-charcoal hover:text-chili"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onAddToCart(sambal, quantity)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-chili px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-terracotta"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      Tambah ke Keranjang
                    </button>
                    {brandConfig.whatsappNumber ? (
                      <a
                        href={`https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent(
                          `Halo Dapur Laras, saya tertarik mengetahui ketersediaan ${sambal.name}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-terracotta/40 px-5 py-3 text-sm font-semibold text-terracotta transition-colors hover:bg-terracotta hover:text-ivory"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Pesan Varian Ini
                      </a>
                    ) : (
                      <a
                        href="#kontak"
                        onClick={onClose}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-terracotta/40 px-5 py-3 text-sm font-semibold text-terracotta transition-colors hover:bg-terracotta hover:text-ivory"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Tanya Ketersediaan
                      </a>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-charcoal/60">
                    <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Harga &amp; stok resmi dikonfirmasi langsung oleh Dapur Laras
                  </span>
                  </div>
                </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
