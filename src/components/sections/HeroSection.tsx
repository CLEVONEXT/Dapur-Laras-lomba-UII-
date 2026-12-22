import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react'
import { brandConfig } from '../../data/sambal'
import { Reveal } from '../animation/Reveal'
import { ImageReveal } from '../animation/ImageReveal'

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-sand/55 bg-paper-texture overflow-hidden"
    >
      {/* Subtle warm radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-chili/[0.05] blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 lg:pr-6">
            <Reveal delay={0.05}>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-terracotta font-semibold mb-5">
                <MapPin className="w-3.5 h-3.5 text-chili" aria-hidden="true" />
                <span>Arsip Kuliner Nusantara · Ragam Sambal Daerah</span>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] xl:text-[4.1rem] font-normal leading-[1.08] tracking-tight text-charcoal mb-6">
                Indonesia Punya Banyak Cerita.{' '}
                <span className="italic text-chili block sm:inline">
                  Setiap Sambal Punya Rasa.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed max-w-xl mb-8">
                {brandConfig.heroSubcopy}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="#jelajahi"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-chili text-ivory text-sm font-semibold tracking-wide hover:bg-terracotta transition-all shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-chili"
                >
                  Jelajahi Ragam Sambal
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#tentang"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-charcoal/25 text-charcoal text-sm font-semibold hover:border-charcoal/60 hover:bg-ivory/70 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
                >
                  Kenali Dapur Laras
                  <ArrowDownRight className="w-4 h-4 text-terracotta" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.38}>
              <div className="pt-6 border-t border-gold/30 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
                <p className="font-display italic text-sm sm:text-base text-terracotta">
                  “{brandConfig.tagline}”
                </p>
                <span className="text-xs uppercase tracking-[0.2em] text-charcoal/55">
                  5 Karakter Daerah · Racikan Autentik
                </span>
              </div>
            </Reveal>
          </div>

          {/* Layered Editorial Photography Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary vertical editorial frame */}
              <ImageReveal direction="up" delay={0.18} className="rounded-sm shadow-xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal/5">
                  <img
                    src="/images/story-nusantara.jpg"
                    alt="Komposisi cabai rawit, bawang merah, serai, daun jeruk, dan ulekan batu vulkanik Nusantara"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-ivory/90 text-[11px] uppercase tracking-[0.2em]">
                    <span>Rempah &amp; Cobek Batu</span>
                    <span>Nusantara</span>
                  </div>
                </div>
              </ImageReveal>

              {/* Overlapping smaller secondary frame */}
              <div className="hidden sm:block absolute -bottom-8 -left-10 w-44 md:w-48 bg-ivory p-2 shadow-lg border border-gold/25">
                <ImageReveal direction="left" delay={0.35}>
                  <div className="aspect-square overflow-hidden">
                    <img
                      src="/images/sambal-bajak.jpg"
                      alt="Sambal Bajak khas Jawa dengan taburan bawang goreng dalam mangkuk tanah liat"
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                  </div>
                </ImageReveal>
                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-charcoal/70 text-center">
                  Tekstur &amp; Aroma Asli
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
