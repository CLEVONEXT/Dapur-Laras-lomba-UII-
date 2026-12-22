import { brandConfig, brandValues } from '../../data/sambal'
import { Reveal } from '../animation/Reveal'
import { StaggerContainer } from '../animation/StaggerContainer'
import { StaggerItem } from '../animation/StaggerItem'

export function BrandValues() {
  return (
    <section id="tentang" className="py-20 sm:py-28 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Manifesto */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-terracotta font-semibold mb-3">
                Filosofi Dapur Laras
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.14] tracking-tight text-charcoal mb-5">
                Menjaga Keaslian Rasa,{' '}
                <span className="italic text-chili">Merayakan Kebersamaan.</span>
              </h2>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed mb-6">
                Bagi kami, sambal adalah jembatan antara tradisi dapur daerah dan meja makan
                keluarga masa kini. Dapur Laras meracik setiap varian dengan menghormati karakter
                asli bahan dan rempah Nusantara.
              </p>
              <div className="pt-5 border-t border-gold/30">
                <p className="font-display italic text-base text-terracotta">
                  “{brandConfig.altTagline}”
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Editorial Numbered Values */}
          <div className="lg:col-span-7">
            <StaggerContainer className="divide-y divide-gold/25 border-t border-b border-gold/25">
              {brandValues.map((val) => {
                const numberColor =
                  val.accent === 'chili'
                    ? 'text-chili'
                    : val.accent === 'olive'
                      ? 'text-olive'
                      : val.accent === 'gold'
                        ? 'text-gold'
                        : 'text-terracotta'

                return (
                  <StaggerItem key={val.id} className="py-7 sm:py-8">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                      <span
                        className={`sm:col-span-2 font-display text-2xl sm:text-3xl italic ${numberColor}`}
                      >
                        {val.number}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="font-display text-xl sm:text-2xl font-normal text-charcoal mb-2">
                          {val.title}
                        </h3>
                        <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed">
                          {val.description}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                )
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}
