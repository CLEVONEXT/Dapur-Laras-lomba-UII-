import { Sparkles, Utensils } from 'lucide-react'
import { regionalStories } from '../../data/sambal'
import { Reveal } from '../animation/Reveal'
import { ImageReveal } from '../animation/ImageReveal'

export function RegionalStory() {
  return (
    <section
      id="cerita"
      className="py-20 sm:py-28 bg-charcoal text-ivory relative overflow-hidden"
    >
      {/* Subtle warm radial ambient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-chili/10 blur-3xl rounded-full"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Editorial Header */}
        <div className="max-w-2xl mb-16 sm:mb-20">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold font-semibold mb-3">
              Cerita Nusantara · Warisan Dapur Daerah
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-ivory mb-4">
              Cerita di Balik Setiap Rasa
            </h2>
            <p className="text-sm sm:text-base text-sand/80 leading-relaxed">
              Di balik warna merah cabai dan aroma rempah yang menguar, tersimpan jejak geografi,
              kebiasaan mengolah bahan, serta identitas kuliner tiap daerah di Nusantara.
            </p>
          </Reveal>
        </div>

        {/* Alternating Asymmetric Storytelling Spreads */}
        <div className="space-y-20 sm:space-y-28">
          {regionalStories.map((story) => {
            const isImageLeft = story.layout === 'image-left'
            return (
              <article
                key={story.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Image */}
                <div
                  className={`lg:col-span-6 ${
                    isImageLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ImageReveal
                    direction={isImageLeft ? 'left' : 'right'}
                    className="border border-gold/20"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-charcoal">
                      <img
                        src={story.image}
                        alt={story.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </ImageReveal>
                </div>

                {/* Story Text */}
                <div
                  className={`lg:col-span-6 ${
                    isImageLeft ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
                  }`}
                >
                  <Reveal direction={isImageLeft ? 'right' : 'left'} delay={0.1}>
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-gold font-semibold mb-4">
                      <span>{story.region}</span>
                      <span className="w-8 h-px bg-gold/45" aria-hidden="true" />
                      <span className="text-sand/70">{story.island}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-normal text-ivory leading-snug mb-5">
                      {story.title}
                    </h3>

                    <p className="text-sm sm:text-base text-sand/85 leading-relaxed mb-7">
                      {story.excerpt}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-gold/20">
                      <div className="flex items-start gap-2.5">
                        <Sparkles
                          className="w-4 h-4 text-gold shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.2em] text-gold/90 mb-1">
                            Karakter Bahan
                          </span>
                          <p className="text-xs sm:text-sm text-sand/80 leading-relaxed">
                            {story.ingredientHighlight}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Utensils
                          className="w-4 h-4 text-gold shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.2em] text-gold/90 mb-1">
                            Cara Pengolahan
                          </span>
                          <p className="text-xs sm:text-sm text-sand/80 leading-relaxed">
                            {story.technique}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
