import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Flame, MapPin, Search, X } from 'lucide-react'
import { sambalProducts, type SambalProduct } from '../../data/sambal'

interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
  onSelectSambal: (sambal: SambalProduct) => void
}

const QUICK_KEYWORDS = ['Bali', 'Pedas segar', 'Asap', 'Andaliman', 'Gurih', 'Jawa']

export function SearchOverlay({ isOpen, onClose, onSelectSambal }: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isOpen) {
      setQuery('')
      return
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60)
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return sambalProducts
    return sambalProducts.filter((item) => {
      const haystack = [
        item.name,
        item.origin,
        item.island,
        item.subtitle,
        item.description,
        ...item.flavorProfile,
        ...item.ingredients,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [query])

  const handlePick = (sambal: SambalProduct) => {
    onClose()
    onSelectSambal(sambal)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Cari sambal Nusantara"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4 pb-8 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-ivory text-charcoal border border-gold/35 shadow-2xl overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-gold/25 bg-sand/45">
              <Search className="w-5 h-5 text-chili shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama sambal, daerah asal, bahan, atau rasa..."
                className="w-full bg-transparent text-sm sm:text-base text-charcoal placeholder:text-charcoal/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pencarian"
                className="w-8 h-8 rounded-full hover:bg-sand flex items-center justify-center text-charcoal/70 hover:text-charcoal transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-5 py-3 border-b border-gold/20 flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-[10px] uppercase tracking-[0.2em] text-terracotta font-semibold shrink-0">
                Populer:
              </span>
              {QUICK_KEYWORDS.map((kw) => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => setQuery(kw)}
                  className="shrink-0 px-2.5 py-1 rounded-full text-xs bg-sand/75 text-charcoal/80 hover:bg-chili hover:text-ivory transition-colors"
                >
                  {kw}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto divide-y divide-gold/20">
              {results.length > 0 ? (
                results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handlePick(item)}
                    className="w-full text-left px-5 py-4 flex items-center gap-4 hover:bg-sand/55 transition-colors group focus:outline-none focus-visible:bg-sand/70"
                  >
                    <div className="w-16 h-16 shrink-0 overflow-hidden bg-sand border border-gold/20">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                          <MapPin className="w-3 h-3 text-chili" aria-hidden="true" />
                          {item.origin}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[10px] text-charcoal/60">
                          <Flame className="w-3 h-3 text-chili fill-chili/80" aria-hidden="true" />
                          {item.heatLevel}/5
                        </span>
                      </div>
                      <h3 className="font-display text-lg text-charcoal group-hover:text-chili transition-colors truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-charcoal/70 truncate">{item.subtitle}</p>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-charcoal/40 group-hover:text-chili shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </button>
                ))
              ) : (
                <div className="px-6 py-12 text-center">
                  <p className="font-display text-lg text-charcoal mb-1">
                    Tidak ditemukan hasil untuk “{query}”
                  </p>
                  <p className="text-xs text-charcoal/65">
                    Coba kata kunci daerah (Bali, Sumatra, Jawa) atau karakter rasa (Gurih, Aromatik).
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
