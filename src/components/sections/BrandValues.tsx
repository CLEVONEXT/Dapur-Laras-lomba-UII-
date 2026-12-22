import { brandConfig, brandValues } from '../../data/sambal'
import { Reveal } from '../animation/Reveal'
import { ImageReveal } from '../animation/ImageReveal'
import { StaggerContainer } from '../animation/StaggerContainer'
import { StaggerItem } from '../animation/StaggerItem'

export function BrandValues() {
  return (
    <section id="tentang" className="section-padding bg-ivory">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Manifesto */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-terracotta font-semibold mb-3">
                Filosofi Dapur Laras
              </p>
              <h2 className="mb-5 font-anton text-[clamp(3rem,5vw,5rem)] uppercase leading-[0.92] tracking-[-0.02em] text-chili">
                Menjaga Keaslian Rasa,{' '}
                <span className="text-charcoal">Merayakan Kebersamaan.</span>
              </h2>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed mb-6">
                Bagi kami, sambal adalah jembatan antara tradisi dapur daerah dan meja makan
                keluarga masa kini. Dapur Laras meracik setiap varian dengan menghormati karakter
                asli bahan dan rempah Nusantara.
              </p>
              <div className="pt-5 border-t border-gold/30">
                <p className="font-handwritten text-2xl text-chili sm:text-3xl">
                  “{brandConfig.altTagline}”
                </p>
              </div>
              <ImageReveal direction="up" delay={0.12} className="mt-6">
                <figure className="relative overflow-hidden">
                  <img
                    src="/images/gallery-jar.jpg"
                    alt="Sambal dalam kemasan kaca di atas meja dengan bahan rempah pilihan"
                    className="aspect-[16/8] w-full object-cover"
                    loading="lazy"
                  />
                  <figcaption className="absolute bottom-3 left-3 bg-ivory/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                    Dari dapur, untuk kebersamaan
                  </figcaption>
                </figure>
              </ImageReveal>
            </Reveal>
          </div>

          {/* Right Editorial Numbered Values */}
          <div className="lg:col-span-7">
            <StaggerContainer className="divide-y divide-charcoal/15 border-l-2 border-chili bg-ivory px-6 text-charcoal sm:px-9">
              {brandValues.map((val) => {
                return (
                  <StaggerItem key={val.id} className="py-7 sm:py-8">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                      <span
                        className="sm:col-span-2 font-anton text-4xl leading-none text-chili sm:text-5xl"
                      >
                        {val.number}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="mb-2 font-display text-xl font-medium text-charcoal sm:text-2xl">
                          {val.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-charcoal/85 sm:text-base">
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
