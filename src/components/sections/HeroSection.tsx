import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react'
import { brandConfig } from '../../data/sambal'
import { Reveal } from '../animation/Reveal'
import { ImageReveal } from '../animation/ImageReveal'

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-ivory pt-28 pb-12 sm:pt-32 sm:pb-16 lg:min-h-[790px] lg:pt-36 lg:pb-20"
    >
      <div className="site-container relative">
        <div className="grid items-center gap-9 lg:min-h-[620px] lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          <div className="relative z-10 lg:-mr-16 lg:py-8">
            <Reveal delay={0.05}>
              <p className="eyebrow mb-5 inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-chili" aria-hidden="true" />
                Peta rasa dari dapur Nusantara
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <h1 className="mb-5 max-w-[820px] font-anton text-[clamp(4rem,8.4vw,7.7rem)] uppercase leading-[0.88] tracking-[-0.025em] text-chili">
                <span className="block">Indonesia</span>
                <span className="block">Punya Banyak</span>
                <span className="block text-charcoal">Cerita</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mb-6 flex items-end gap-4 sm:gap-6">
                <span className="font-handwritten -rotate-3 text-3xl leading-none text-chili sm:text-4xl lg:text-5xl">
                  Setiap Sambal Punya Rasa.
                </span>
                <span className="mb-1 hidden h-px flex-1 bg-chili/45 sm:block" aria-hidden="true" />
              </div>
              <p className="mb-7 max-w-[440px] text-sm leading-7 text-charcoal/75 sm:text-base">
                {brandConfig.heroSubcopy}
              </p>
            </Reveal>

            <Reveal delay={0.27}>
              <div className="mb-8 flex flex-wrap items-center gap-3">
                <a
                  href="#jelajahi"
                  className="inline-flex min-h-12 items-center gap-3 bg-chili px-6 text-sm font-semibold tracking-wide text-ivory shadow-sm transition hover:-translate-y-0.5 hover:bg-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-chili focus-visible:ring-offset-2"
                >
                  Jelajahi ragam sambal
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#tentang"
                  className="inline-flex min-h-12 items-center gap-2 border border-charcoal/25 px-5 text-sm font-semibold text-charcoal transition hover:border-terracotta hover:text-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
                >
                  Kenali Dapur Laras
                  <ArrowDownRight className="h-4 w-4 text-terracotta" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-terracotta/30 pt-4">
                <p className="font-display text-lg italic text-terracotta">
                  “{brandConfig.tagline}”
                </p>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/55">
                  5 racikan · 5 cerita daerah
                </span>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:pl-8">
            <ImageReveal direction="up" delay={0.16}>
              <figure className="relative">
                <div className="absolute -bottom-5 -left-5 -right-5 -top-5 bg-ivory" aria-hidden="true" />
                <div className="relative aspect-[0.82] overflow-hidden bg-sand">
                  <img
                    src="/images/story-nusantara.jpg"
                    alt="Cabai segar, bawang merah, rempah, dan cobek batu untuk racikan sambal Nusantara"
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <figcaption className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 bg-gradient-to-t from-charcoal/75 to-transparent px-5 pb-5 pt-16 text-ivory sm:px-7 sm:pb-7">
                    <span className="max-w-[230px] text-[10px] font-semibold uppercase leading-relaxed tracking-[0.2em]">
                      Bahan pilihan, diracik penuh perhatian
                    </span>
                    <span className="font-display text-sm italic text-ivory/85">
                      01 / Nusantara
                    </span>
                  </figcaption>
                </div>
              </figure>
            </ImageReveal>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-9 -top-8 -z-0 hidden h-28 w-28 rounded-full border-[10px] border-chili lg:block"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
