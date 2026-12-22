import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Flame,
  MapPin,
  Pause,
  Play,
  ShoppingBag,
} from 'lucide-react'
import {
  formatRupiah,
  sambalProducts,
  SIMULATED_PRICE,
  type SambalProduct,
} from '../../data/sambal'
import { Reveal } from '../animation/Reveal'

interface SambalExplorerProps {
  onSelectSambal: (sambal: SambalProduct) => void
  onAddToCart: (sambal: SambalProduct) => void
}

const AUTOPLAY_INTERVAL_MS = 5200

function HeatMeter({ level }: { level: number }) {
  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`Tingkat kepedasan ${level} dari 5`}
      title={`Tingkat kepedasan ${level}/5`}
    >
      {[1, 2, 3, 4, 5].map((idx) => (
        <Flame
          key={idx}
          className={`w-3.5 h-3.5 ${
            idx <= level ? 'text-chili fill-chili/85' : 'text-charcoal/20'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export function SambalExplorer({ onSelectSambal, onAddToCart }: SambalExplorerProps) {
  const prefersReduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [isManuallyPaused, setIsManuallyPaused] = useState(false)
  const [isPointerInside, setIsPointerInside] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const isPaused = isManuallyPaused || isPointerInside || hasFocus

  const total = sambalProducts.length
  const current = sambalProducts[activeIndex]

  const goTo = useCallback(
    (nextIndex: number, dir?: 1 | -1) => {
      const normalized = (nextIndex + total) % total
      setDirection(dir ?? (normalized >= activeIndex ? 1 : -1))
      setActiveIndex(normalized)
    },
    [activeIndex, total]
  )

  const goNext = useCallback(() => {
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const goPrev = useCallback(() => {
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  useEffect(() => {
    if (isPaused || prefersReduced) return
    const timer = window.setInterval(() => {
      setDirection(1)
      setActiveIndex((prev) => (prev + 1) % total)
    }, AUTOPLAY_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [isPaused, prefersReduced, total])

  const slideVariants = {
    enter: (dir: 1 | -1) =>
      prefersReduced
        ? { opacity: 0 }
        : { opacity: 0, x: dir * 36 },
    center: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
    exit: (dir: 1 | -1) =>
      prefersReduced
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: dir * -36,
            transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
          },
  }

  return (
    <section id="jelajahi" className="section-padding bg-ivory">
      <div className="site-container">
        <div className="grid gap-6 border-b border-charcoal/25 pb-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-terracotta">
              Koleksi Kurasi · Peta Rasa Nusantara
            </p>
            <h2 className="font-anton text-[clamp(3rem,6.4vw,6rem)] uppercase leading-[0.9] tracking-[-0.02em] text-chili">
              Sambal dari Penjuru Nusantara
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="flex items-end justify-between gap-5 lg:col-span-4">
            <p className="max-w-[280px] text-sm leading-6 text-charcoal/75">
              Lima racikan, lima karakter daerah. Kenali cerita dan rasa di balik setiap sambal.
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setIsManuallyPaused((p) => !p)}
                aria-label={
                  isManuallyPaused ? 'Lanjutkan geser otomatis' : 'Jeda geser otomatis'
                }
                title={isManuallyPaused ? 'Lanjutkan otomatis' : 'Jeda otomatis'}
                className="inline-flex h-10 w-10 items-center justify-center border border-charcoal/25 bg-sand/35 text-charcoal transition-colors hover:bg-sand focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
              >
                {isManuallyPaused ? (
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Sambal sebelumnya"
                className="inline-flex h-10 w-10 items-center justify-center border border-charcoal/25 text-charcoal transition-colors hover:bg-sand focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Sambal berikutnya"
                className="inline-flex h-10 w-10 items-center justify-center bg-chili text-ivory transition-colors hover:bg-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Interactive Editorial Carousel Stage */}
        <div
          className="relative mt-9 sm:mt-12"
          onMouseEnter={() => setIsPointerInside(true)}
          onMouseLeave={() => setIsPointerInside(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setHasFocus(false)
            }
          }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) goNext()
                else if (info.offset.x > 55) goPrev()
              }}
              className="grid cursor-grab grid-cols-1 items-center gap-8 active:cursor-grabbing lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => onSelectSambal(current)}
                  className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
                  aria-label={`Lihat detail ${current.name}`}
                >
                  <div className="relative aspect-[1.14] overflow-hidden bg-sand sm:aspect-[1.3]">
                    <img
                      src={current.image}
                      alt={`${current.name} dari ${current.origin}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-transparent to-transparent" aria-hidden="true" />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-ivory px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal sm:left-6 sm:top-6">
                      <MapPin className="w-3 h-3 text-chili" aria-hidden="true" />
                      <span>{current.origin}</span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-ivory sm:bottom-6 sm:left-6 sm:right-6">
                      <span className="font-anton text-5xl uppercase leading-none sm:text-7xl">
                        0{activeIndex + 1}
                      </span>
                      <span className="text-right text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-xs">
                        Klik untuk cerita lengkap
                      </span>
                    </div>
                  </div>
                </button>
              </div>

              <div className="lg:col-span-5 lg:py-5">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-semibold">
                    {current.island}
                  </span>
                  <HeatMeter level={current.heatLevel} />
                </div>

                <h3 className="font-anton text-4xl uppercase leading-[0.95] text-charcoal sm:text-5xl lg:text-6xl">
                  {current.name}
                </h3>
                <p className="mb-4 mt-2 font-display text-base italic text-terracotta sm:text-lg">
                  {current.subtitle}
                </p>

                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed mb-4">
                  {current.description}
                </p>
                <p className="text-xs sm:text-sm text-charcoal/65 italic leading-relaxed mb-6">
                  {current.culinaryNote}
                </p>

                <div className="mb-5 border-l-2 border-chili pl-3">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-terracotta">
                    Perkiraan harga · simulasi
                  </span>
                  <strong className="font-display text-2xl text-charcoal">
                    {formatRupiah(SIMULATED_PRICE)}
                  </strong>
                </div>

                {/* Flavor Tags */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {current.flavorProfile.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-sand/80 text-charcoal/85 border border-gold/25 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onAddToCart(current)}
                    className="inline-flex min-h-11 items-center gap-2 bg-chili px-5 py-2.5 text-xs font-semibold text-ivory transition-colors hover:bg-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Tambah ke keranjang
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSambal(current)}
                    className="inline-flex min-h-11 items-center gap-2 px-2 py-2.5 text-xs font-semibold text-charcoal transition-colors hover:text-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-chili sm:text-sm"
                  >
                    <span>Buka Profil &amp; Bahan</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-[11px] text-charcoal/55">
                    Geser kartu atau pilih varian di bawah
                  </span>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="mt-10 grid grid-cols-2 gap-x-4 sm:grid-cols-3 lg:grid-cols-5">
            {sambalProducts.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative border-t-2 py-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-chili ${
                    isActive
                      ? 'border-chili text-chili'
                      : 'border-charcoal/25 text-charcoal hover:border-charcoal/60'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-anton text-2xl leading-none sm:text-3xl">
                      0{idx + 1}
                    </span>
                    <span className="truncate text-[9px] font-semibold uppercase tracking-[0.16em] text-terracotta sm:text-[10px]">
                      {item.origin}
                    </span>
                  </div>
                  <span className="mt-2 block truncate font-display text-sm sm:text-base">
                    {item.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
