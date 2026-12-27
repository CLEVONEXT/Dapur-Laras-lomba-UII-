import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, MapPin, Search, X } from 'lucide-react'
import { sambalProducts, type SambalProduct } from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'
import { HeatMeter } from './HeatMeter'

interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
  onSelectSambal: (sambal: SambalProduct) => void
}

export function SearchOverlay({ isOpen, onClose, onSelectSambal }: SearchOverlayProps) {
  const { t, pick } = useLanguage()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const keywords =
    t('search.suggestions') === 'Suggestions'
      ? ['Matah', 'Smoky', 'Andaliman', 'Green chilli', 'Sweet', 'Bali']
      : ['Matah', 'Asap', 'Andaliman', 'Cabai hijau', 'Manis', 'Bali']

  useEffect(() => {
    if (!isOpen) {
      setQuery('')
      return
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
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
    const search = query.trim().toLowerCase()
    if (!search) return sambalProducts
    return sambalProducts.filter((item) => {
      const haystack = [
        item.name.id,
        item.name.en,
        item.origin.id,
        item.origin.en,
        item.island.id,
        item.island.en,
        item.subtitle.id,
        item.subtitle.en,
        item.description.id,
        item.description.en,
        ...item.ingredients.map((entry) => `${entry.id} ${entry.en}`),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(search)
    })
  }, [query])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t('search.title')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto bg-charcoal/68 px-3 pb-8 pt-20 backdrop-blur-md sm:px-5 sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-[1.6rem] border border-white/45 bg-paper text-charcoal shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-brown/15 bg-sand/35 px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-chili" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('search.placeholder')}
                aria-label={t('search.title')}
                className="w-full bg-transparent text-sm text-charcoal placeholder:text-brown/50 focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t('search.close')}
                className="grid h-8 w-8 place-items-center rounded-full text-brown hover:bg-sand hover:text-charcoal"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-brown/10 px-5 py-3">
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-terracotta">
                {t('search.suggestions')}:
              </span>
              {keywords.map((keyword) => (
                <button
                  key={keyword}
                  type="button"
                  onClick={() => setQuery(keyword)}
                  className="shrink-0 rounded-full bg-sand/70 px-3 py-1.5 text-[11px] font-semibold text-charcoal/75 hover:bg-chili hover:text-paper"
                >
                  {keyword}
                </button>
              ))}
            </div>

            <div className="max-h-[55vh] divide-y divide-brown/10 overflow-y-auto">
              {results.length > 0 ? (
                results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose()
                      onSelectSambal(item)
                    }}
                    className="group flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-sand/40"
                  >
                    <div className="jar-stage h-16 w-14 shrink-0">
                      <img
                        src={item.jarImage}
                        alt={pick(item.name)}
                        className="jar-image h-full w-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.14em] text-terracotta">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {pick(item.origin)}
                      </span>
                      <h3 className="mt-0.5 truncate font-display text-xl leading-none group-hover:text-chili">
                        {pick(item.name)}
                      </h3>
                      <p className="mt-1 truncate text-xs text-brown/75">{pick(item.subtitle)}</p>
                    </div>
                    <div className="hidden shrink-0 sm:block">
                      <HeatMeter product={item} compact />
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-brown/40 group-hover:text-chili"
                      aria-hidden="true"
                    />
                  </button>
                ))
              ) : (
                <div className="px-6 py-12 text-center">
                  <p className="font-display text-2xl">{t('search.empty')}</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
