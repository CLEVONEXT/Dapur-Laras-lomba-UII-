import { galleryItems } from '../../data/sambal'
import { Reveal } from '../animation/Reveal'
import { ImageReveal } from '../animation/ImageReveal'

export function GallerySection() {
  const [first, second, third, fourth] = galleryItems

  return (
    <section id="galeri" className="py-20 sm:py-28 bg-sand/45">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-terracotta font-semibold mb-3">
              A Closer Look · Galeri Visual
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-charcoal">
              Jejak Warna &amp; Tekstur
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-sm text-charcoal/75 max-w-md leading-relaxed">
              Sekilas potret bahan segar, batu ulekan, serta kemasan sambal yang menjaga keharuman
              rempah Nusantara.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* Tall Left Feature */}
          <figure className="md:col-span-5 group">
            <ImageReveal direction="up" delay={0.06} className="mb-3">
              <div className="aspect-[4/5] overflow-hidden bg-charcoal/5">
                <img
                  src={first.image}
                  alt={first.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>
            </ImageReveal>
            <figcaption className="flex items-baseline justify-between gap-4 pt-1">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-terracotta font-semibold">
                  {first.regionLabel}
                </span>
                <p className="font-display text-lg text-charcoal">{first.title}</p>
                <p className="text-xs text-charcoal/70 mt-0.5">{first.caption}</p>
              </div>
            </figcaption>
          </figure>

          {/* Right Column: Wide top + 2 Squares bottom */}
          <div className="md:col-span-7 flex flex-col gap-6 lg:gap-8">
            <figure className="group">
              <ImageReveal direction="right" delay={0.14} className="mb-3">
                <div className="aspect-[16/9] overflow-hidden bg-charcoal/5">
                  <img
                    src={second.image}
                    alt={second.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
              </ImageReveal>
              <figcaption>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-terracotta font-semibold">
                  {second.regionLabel}
                </span>
                <p className="font-display text-lg text-charcoal">{second.title}</p>
                <p className="text-xs text-charcoal/70 mt-0.5">{second.caption}</p>
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              {[third, fourth].map((item, i) => (
                <figure key={item.id} className="group">
                  <ImageReveal direction="up" delay={0.2 + i * 0.08} className="mb-3">
                    <div className="aspect-[4/3] overflow-hidden bg-charcoal/5">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>
                  </ImageReveal>
                  <figcaption>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-terracotta font-semibold">
                      {item.regionLabel}
                    </span>
                    <p className="font-display text-base text-charcoal">{item.title}</p>
                    <p className="text-xs text-charcoal/70 mt-0.5">{item.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
