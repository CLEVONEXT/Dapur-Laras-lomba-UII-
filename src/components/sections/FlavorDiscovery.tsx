import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Compass, Flame, RotateCcw, ShoppingBag } from 'lucide-react'
import {
  flavorTags,
  sambalProducts,
  formatRupiah,
  SIMULATED_PRICE,
  type FlavorTag,
  type SambalProduct,
} from '../../data/sambal'
import { Reveal } from '../animation/Reveal'

interface FlavorDiscoveryProps {
  onSelectSambal: (sambal: SambalProduct) => void
  onAddToCart: (sambal: SambalProduct) => void
}

export function FlavorDiscovery({ onSelectSambal, onAddToCart }: FlavorDiscoveryProps) {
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
    <section id="karakter-rasa" className="section-padding bg-sand/65 bg-paper-texture">
      <div className="site-container">
        <div className="mb-10 grid grid-cols-1 items-end gap-8 sm:mb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta">
                <Compass className="w-3.5 h-3.5 text-chili" aria-hidden="true" />
                <span>Eksplorasi Cita Rasa</span>
              </div>
              <h2 className="font-anton text-[clamp(3.2rem,6.6vw,6.2rem)] uppercase leading-[0.9] tracking-[-0.02em] text-chili">
                Kenali Karakter Rasanya
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="max-w-lg text-sm leading-relaxed text-charcoal/80 sm:text-base">
                Setiap penikmat sambal punya selera berbeda—ada yang mencari kesegaran jeruk dan
                serai, ada pula yang merindukan gurihnya tumisan atau sengatan rawit. Pilih karakter
                rasa untuk menemukan sambal yang paling sesuai.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15}>
          <div
            role="group"
            aria-label="Filter karakter rasa sambal"
            className="flex items-center gap-2 overflow-x-auto border-y border-charcoal/25 py-4 no-scrollbar sm:flex-wrap"
          >
            <button
              type="button"
              onClick={() => setSelectedFlavor('Semua')}
              aria-pressed={selectedFlavor === 'Semua'}
              className={`shrink-0 border px-4 py-2.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-chili sm:text-sm ${
                selectedFlavor === 'Semua'
                  ? 'border-chili bg-chili text-ivory'
                  : 'border-transparent bg-ivory/75 text-charcoal/80 hover:border-charcoal/35 hover:text-chili'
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
                  className={`shrink-0 border px-4 py-2.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-chili sm:text-sm ${
                    isSelected
                      ? 'border-chili bg-chili text-ivory'
                      : 'border-transparent bg-ivory/75 text-charcoal/80 hover:border-charcoal/35 hover:text-chili'
                  }`}
                >
                  {tag.label}
                </button>
              )
            })}
          </div>

          <p className="font-handwritten mt-3 text-2xl text-chili sm:text-3xl">
            {activeNote}
          </p>
        </Reveal>

        <div className="mt-10">
          <AnimatePresence mode="popLayout">
            {filteredSambals.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16"
              >
                {filteredSambals.map((item, index) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`group flex flex-col ${
                      index % 4 === 0
                        ? 'lg:col-span-7'
                        : index % 4 === 1
                          ? 'lg:col-span-5 lg:pt-20'
                          : index % 4 === 2
                            ? 'lg:col-span-5'
                            : 'lg:col-span-7 lg:pt-12'
                    }`}
                  >
                    <div className="flex h-full flex-col">
                      <button
                        type="button"
                        onClick={() => onSelectSambal(item)}
                        className="relative mb-4 block aspect-[1.14] w-full overflow-hidden bg-ivory text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-chili sm:aspect-[1.28]"
                        aria-label={`Lihat detail ${item.name}`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <span className="absolute left-4 top-4 bg-ivory px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal">
                          {item.origin}
                        </span>
                      </button>

                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                          {item.island}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[11px] text-charcoal/70">
                          <Flame className="w-3 h-3 text-chili fill-chili/80" aria-hidden="true" />
                          {item.heatLevel}/5
                        </span>
                      </div>

                      <h3 className="mb-1.5 font-anton text-3xl uppercase leading-none text-charcoal sm:text-4xl">
                        <button
                          type="button"
                          onClick={() => onSelectSambal(item)}
                          className="text-left hover:text-chili transition-colors focus:outline-none"
                        >
                          {item.name}
                        </button>
                      </h3>
                      <p className="mb-3 font-display text-sm italic text-terracotta sm:text-base">
                        {item.subtitle}
                      </p>
                      <p className="mb-5 text-xs leading-relaxed text-charcoal/75 sm:text-sm">
                        {item.description}
                      </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/25 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.flavorProfile.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className={`text-[10px] px-2 py-1 ${
                              tag === selectedFlavor
                                ? 'bg-chili text-ivory font-semibold'
                                : 'bg-sand text-charcoal/80'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="text-right">
                          <span className="block text-[9px] uppercase tracking-wider text-charcoal/50">
                            Simulasi
                          </span>
                          <span className="block whitespace-nowrap text-xs font-semibold text-charcoal">
                            {formatRupiah(SIMULATED_PRICE)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          aria-label={`Tambah ${item.name} ke keranjang`}
                          className="inline-flex h-10 w-10 items-center justify-center bg-chili text-ivory transition-colors hover:bg-terracotta"
                        >
                          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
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
