import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Compass, Flame, MapPin, RotateCcw } from 'lucide-react'
import {
  flavorTags,
  sambalProducts,
  type FlavorTag,
  type SambalProduct,
} from '../../data/sambal'
import { Reveal } from '../animation/Reveal'

interface FlavorDiscoveryProps {
  onSelectSambal: (sambal: SambalProduct) => void
}

export function FlavorDiscovery({ onSelectSambal }: FlavorDiscoveryProps) {
  const [selectedFlavor, setSelectedFlavor] = useState<FlavorTag | 'Semua'>('Semua')

  const filteredSambals = useMemo(() => {
    if (selectedFlavor === 'Semua') return sambalProducts
    return sambalProducts.filter((item) => item.flavorProfile.includes(selectedFlavor))
  }, [selectedFlavor])

  const activeNote = useMemo(() => {
    if (selectedFlavor === 'Semua') {
      return 'Menampilkan seluruh karakter rasa dari koleksi Dapur Laras.'
    }
    return flavorTags.find((f) => f.id === selectedFlavor)?.note ?? ''
  }, [selectedFlavor])

  return (
    <section id="karakter-rasa" className="py-20 sm:py-28 bg-sand/65 bg-paper-texture">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10 sm:mb-12">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-terracotta font-semibold mb-3">
                <Compass className="w-3.5 h-3.5 text-chili" aria-hidden="true" />
                <span>Eksplorasi Cita Rasa</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-charcoal">
                Kenali Karakter Rasanya
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:pt-6">
            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                Setiap penikmat sambal punya selera berbeda—ada yang mencari kesegaran jeruk dan
                serai, ada pula yang merindukan gurihnya tumisan atau sengatan rawit. Pilih karakter
                rasa untuk menemukan sambal yang paling sesuai.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Interactive Flavor Chips */}
        <Reveal delay={0.15}>
          <div
            role="group"
            aria-label="Filter karakter rasa sambal"
            className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2 sm:flex-wrap"
          >
            <button
              type="button"
              onClick={() => setSelectedFlavor('Semua')}
              aria-pressed={selectedFlavor === 'Semua'}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border focus:outline-none focus-visible:ring-2 focus-visible:ring-chili ${
                selectedFlavor === 'Semua'
                  ? 'bg-charcoal text-ivory border-charcoal shadow-sm'
                  : 'bg-ivory/80 text-charcoal/80 border-gold/35 hover:border-charcoal/50'
              }`}
            >
              Semua Karakter ({sambalProducts.length})
            </button>

            {flavorTags.map((tag) => {
              const isSelected = selectedFlavor === tag.id
              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => setSelectedFlavor(tag.id)}
                  aria-pressed={isSelected}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border focus:outline-none focus-visible:ring-2 focus-visible:ring-chili ${
                    isSelected
                      ? 'bg-chili text-ivory border-chili shadow-sm'
                      : 'bg-ivory/80 text-charcoal/80 border-gold/35 hover:border-chili/50 hover:text-chili'
                  }`}
                >
                  {tag.label}
                </button>
              )
            })}
          </div>

          <p className="mt-3 text-xs sm:text-sm italic text-terracotta/90 font-display">
            {activeNote}
          </p>
        </Reveal>

        {/* Filtered Results */}
        <div className="mt-8">
          <AnimatePresence mode="popLayout">
            {filteredSambals.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredSambals.map((item) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="group bg-ivory border border-gold/25 p-4 flex flex-col justify-between hover:border-chili/40 transition-colors"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectSambal(item)}
                        className="block w-full text-left overflow-hidden aspect-[16/10] bg-sand mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-chili"
                        aria-label={`Lihat detail ${item.name}`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </button>

                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                          <MapPin className="w-3 h-3 text-chili" aria-hidden="true" />
                          {item.origin}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[11px] text-charcoal/70">
                          <Flame className="w-3 h-3 text-chili fill-chili/80" aria-hidden="true" />
                          {item.heatLevel}/5
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-normal text-charcoal mb-1.5">
                        <button
                          type="button"
                          onClick={() => onSelectSambal(item)}
                          className="text-left hover:text-chili transition-colors focus:outline-none"
                        >
                          {item.name}
                        </button>
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed mb-4">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-gold/20 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {item.flavorProfile.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className={`text-[10px] px-2 py-0.5 rounded-full ${
                              tag === selectedFlavor
                                ? 'bg-chili/15 text-chili font-semibold'
                                : 'bg-sand text-charcoal/75'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectSambal(item)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-chili hover:text-terracotta"
                      >
                        Lihat
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty-flavor-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-ivory border border-gold/30 p-10 text-center max-w-lg mx-auto"
              >
                <p className="font-display text-xl text-charcoal mb-2">
                  Belum ada varian dengan karakter ini
                </p>
                <p className="text-sm text-charcoal/70 mb-5">
                  Coba pilih karakter rasa lain atau tampilkan semua koleksi sambal Dapur Laras.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedFlavor('Semua')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-chili text-ivory text-xs font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Tampilkan Semua
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
