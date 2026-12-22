import { Sparkles, Utensils } from 'lucide-react'
import { regionalStories } from '../../data/sambal'
import { Reveal } from '../animation/Reveal'
import { ImageReveal } from '../animation/ImageReveal'

export function RegionalStory() {
  return (
    <section
      id="cerita"
      className="section-padding relative overflow-hidden bg-chili text-ivory"
    >
      <div className="site-container relative z-10">
        <div className="mb-14 grid gap-6 sm:mb-20 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-sand">
              Cerita Nusantara · Warisan Dapur Daerah
            </p>
            <h2 className="max-w-4xl font-anton text-[clamp(3.2rem,7vw,6.8rem)] uppercase leading-[0.9] tracking-[-0.02em] text-ivory">
              Satu Cabai, Seribu Bahasa Rasa
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
              Di balik warna merah cabai dan aroma rempah yang menguar, tersimpan jejak geografi,
              kebiasaan mengolah bahan, serta identitas kuliner tiap daerah di Nusantara.
            </p>
          </Reveal>
        </div>

        <div className="space-y-16 sm:space-y-24">
          {regionalStories.map((story, index) => {
            const isImageLeft = story.layout === 'image-left'
            return (
              <article
                key={story.id}
                className="grid grid-cols-1 items-center gap-8 border-t border-ivory/25 pt-8 lg:grid-cols-12 lg:gap-14 lg:pt-12"
              >
                <div
                  className={`lg:col-span-6 ${
                    isImageLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ImageReveal
                    direction={isImageLeft ? 'left' : 'right'}
                    className="relative"
                  >
                    <div className="relative aspect-[1.2] overflow-hidden bg-charcoal/15">
                      <img
                        src={story.image}
                        alt={story.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute bottom-3 left-4 font-anton text-6xl leading-none text-ivory sm:bottom-5 sm:left-6 sm:text-8xl">
                        0{index + 1}
                      </span>
                    </div>
                  </ImageReveal>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isImageLeft ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
                  }`}
                >
                  <Reveal direction={isImageLeft ? 'right' : 'left'} delay={0.1}>
                    <div className="mb-4 flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
                      <span>{story.region}</span>
                      <span className="h-px w-8 bg-ivory/45" aria-hidden="true" />
                      <span className="text-ivory/65">{story.island}</span>
                    </div>

                    <h3 className="mb-5 font-display text-3xl font-medium leading-[1.05] text-ivory sm:text-4xl lg:text-5xl">
                      {story.title}
                    </h3>

                    <p className="mb-7 text-sm leading-relaxed text-ivory/80 sm:text-base">
                      {story.excerpt}
                    </p>

                    <div className="grid grid-cols-1 gap-4 border-t border-ivory/25 pt-6 sm:grid-cols-2">
                      <div className="flex items-start gap-2.5">
                        <Sparkles
                          className="mt-0.5 h-4 w-4 shrink-0 text-sand"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-sand">
                            Karakter Bahan
                          </span>
                          <p className="text-xs leading-relaxed text-ivory/75 sm:text-sm">
                            {story.ingredientHighlight}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Utensils
                          className="mt-0.5 h-4 w-4 shrink-0 text-sand"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-sand">
                            Cara Pengolahan
                          </span>
                          <p className="text-xs leading-relaxed text-ivory/75 sm:text-sm">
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
