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
} from 'lucide-react'
import { sambalProducts, type SambalProduct } from '../../data/sambal'
import { Reveal } from '../animation/Reveal'

interface SambalExplorerProps {
  onSelectSambal: (sambal: SambalProduct) => void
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

export function SambalExplorer({ onSelectSambal }: SambalExplorerProps) {
  const prefersReduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [isPaused, setIsPaused] = useState(false)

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
    <section id="jelajahi" className="py-16 sm:py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Editorial Header + Carousel Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-gold/25">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-terracotta font-semibold mb-2.5">
              Koleksi Kurasi · Peta Rasa Nusantara
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-charcoal">
              Jelajahi Ragam Sambal
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="flex items-center justify-between lg:justify-end gap-4">
            <span className="font-display italic text-sm text-terracotta">
              0{activeIndex + 1} / 0{total}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Lanjutkan geser otomatis' : 'Jeda geser otomatis'}
                title={isPaused ? 'Lanjutkan otomatis' : 'Jeda otomatis'}
                className="w-10 h-10 rounded-full border border-gold/35 bg-sand/40 text-charcoal hover:bg-sand transition-colors inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
              >
                {isPaused ? (
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={goPrev}
                aria-label="Sambal sebelumnya"
                className="w-10 h-10 rounded-full border border-gold/35 bg-ivory text-charcoal hover:bg-sand hover:border-charcoal/40 transition-colors inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Sambal berikutnya"
                className="w-10 h-10 rounded-full bg-chili text-ivory hover:bg-terracotta transition-colors inline-flex items-center justify-center shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-chili"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Interactive Editorial Carousel Stage */}
        <div
          className="mt-10 sm:mt-12 relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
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
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center cursor-grab active:cursor-grabbing"
            >
              {/* Photo Column */}
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => onSelectSambal(current)}
                  className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
                  aria-label={`Lihat detail ${current.name}`}
                >
                  <div className="relative aspect-[16/10] sm:aspect-[16/11] overflow-hidden bg-sand border border-gold/25 shadow-md">
                    <img
                      src={current.image}
                      alt={`${current.name} dari ${current.origin}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      draggable={false}
                    />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-ivory/92 backdrop-blur-sm px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-charcoal border border-gold/20">
                      <MapPin className="w-3 h-3 text-chili" aria-hidden="true" />
                      <span>{current.origin}</span>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-charcoal/80 backdrop-blur-sm text-ivory px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity">
                      Klik untuk detail
                    </div>
                  </div>
                </button>
              </div>

              {/* Editorial Copy Column */}
              <div className="lg:col-span-5">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-semibold">
                    {current.island}
                  </span>
                  <HeatMeter level={current.heatLevel} />
                </div>

                <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-normal text-charcoal leading-tight mb-2">
                  {current.name}
                </h3>
                <p className="font-display italic text-base sm:text-lg text-terracotta mb-4">
                  {current.subtitle}
                </p>

                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed mb-4">
                  {current.description}
                </p>
                <p className="text-xs sm:text-sm text-charcoal/65 italic leading-relaxed mb-6">
                  {current.culinaryNote}
                </p>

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

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectSambal(current)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal text-ivory text-xs sm:text-sm font-semibold hover:bg-chili transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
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

          {/* Interactive Thumbnail & Progress Strip */}
          <div className="mt-10 pt-6 border-t border-gold/25 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {sambalProducts.map((item, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative text-left p-2.5 border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-chili ${
                    isActive
                      ? 'bg-sand/85 border-chili/50 shadow-sm'
                      : 'bg-ivory border-gold/20 hover:border-gold/55 hover:bg-sand/35'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-11 h-11 shrink-0 overflow-hidden bg-sand">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-terracotta truncate">
                        {item.origin}
                      </span>
                      <span
                        className={`block font-display text-sm truncate ${
                          isActive ? 'text-chili font-medium' : 'text-charcoal'
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                  </div>

                  {/* Subtle active progress indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="carousel-active-bar"
                      className="mt-2 h-[2px] bg-chili w-full"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
