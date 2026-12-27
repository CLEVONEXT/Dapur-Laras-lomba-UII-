import { ArrowRight, ArrowUpRight, MapPin, ShoppingBag } from 'lucide-react'
import { brandConfig, formatRupiah, sambalProducts, type SambalProduct } from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'
import { SlideReveal } from '../animation/SlideReveal'
import { HeatMeter } from '../ui/HeatMeter'

interface ProductCollectionProps {
  onDetail: (product: SambalProduct) => void
  onAddToCart: (product: SambalProduct) => void
  onOrder: (product: SambalProduct) => void
}

/**
 * Collection grid for the five jars:
 *   row 1: three equal cards (Ijo, Roa, Andaliman)
 *   row 2: two equal, wider cards (Bajak, Matah)
 * All six columns per row always fill the width, and every card shares one style.
 */
const cardClasses = [
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-6',
  'md:col-span-6',
]

/** Cutouts with a landscape source need a wider stage to read at the same visual height. */
const landscapeJars = new Set(['sambal-matah'])

function productHref(product: SambalProduct) {
  return `https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent(
    `Halo Dapur Laras, saya tertarik memesan ${product.name.id} (1 jar). Mohon info ketersediaan dan pengiriman.`,
  )}`
}

export function ProductCollection({ onDetail, onAddToCart, onOrder }: ProductCollectionProps) {
  const { language, t, pick } = useLanguage()

  return (
    <section id="koleksi" className="section-padding relative overflow-hidden bg-paper">
      <div className="site-container">
        <div className="mb-10 grid gap-6 md:grid-cols-[1fr_0.62fr] md:items-end">
          <SlideReveal direction="left" distance={46} parallax={false}>
            <p className="eyebrow">{t('collection.eyebrow')}</p>
            <h2 className="editorial-title mt-4 max-w-[790px] text-charcoal">
              {t('collection.title')} <em>{t('collection.titleAccent')}</em>
            </h2>
          </SlideReveal>
          <SlideReveal
            direction="right"
            distance={38}
            delay={0.08}
            className="md:justify-self-end md:pb-1"
          >
            <p className="max-w-sm text-sm leading-7 text-brown">{t('collection.description')}</p>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.15em] text-brown/65">
              {t('collection.browseNote')}
            </p>
          </SlideReveal>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-stretch md:gap-5">
          {sambalProducts.map((product, index) => {
            const isLandscapeJar = landscapeJars.has(product.id)
            const isWide = index >= 3
            return (
              <SlideReveal
                key={product.id}
                direction={index % 2 === 1 ? 'right' : 'left'}
                distance={42}
                delay={index * 0.06}
                className={`${cardClasses[index] ?? 'md:col-span-6'} h-full [&>div]:h-full`}
              >
                <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-[1.6rem] border border-brown/12 bg-paper p-4 shadow-[0_22px_60px_-46px_rgba(36,28,24,.38)] sm:rounded-[2rem] sm:p-5">
                  <button
                    type="button"
                    onClick={() => onDetail(product)}
                    className="jar-stage relative h-[250px] w-full p-2 sm:h-[320px]"
                    aria-label={`${t('collection.view')}: ${pick(product.name)}`}
                  >
                    <span
                      className="flex h-full w-full items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.04] group-hover:-rotate-1"
                    >
                      <img
                        src={product.jarImage}
                        alt={`${pick(product.name)} — ${pick(product.origin)}`}
                        className={`jar-image h-full w-full ${
                          isLandscapeJar
                            ? 'max-h-[240px] max-w-[340px] sm:max-h-[300px] sm:max-w-[400px]'
                            : 'max-h-[220px] max-w-[240px] sm:max-h-[290px] sm:max-w-[300px]'
                        }`}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span
                      className="pointer-events-none absolute inset-x-6 bottom-2 h-5 rounded-[50%] bg-charcoal/12 blur-md"
                      aria-hidden="true"
                    />
                  </button>

                  <div className="flex min-w-0 flex-1 flex-col justify-between p-1 sm:p-2">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-terracotta">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {pick(product.origin)}
                        </span>
                        <HeatMeter product={product} />
                      </div>

                      <button
                        type="button"
                        onClick={() => onDetail(product)}
                        className="group/title block text-left"
                      >
                        <h3 className="font-display text-[2.15rem] leading-[0.94] tracking-[-0.035em] text-charcoal transition-colors group-hover/title:text-chili sm:text-[2.5rem]">
                          {pick(product.name)}
                        </h3>
                      </button>
                      <p className="mt-1.5 font-display text-[1.05rem] italic leading-tight text-brown">
                        {pick(product.subtitle)}
                      </p>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-charcoal/68">
                        {pick(product.description)}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-brown/15 pt-4">
                      <div className="mb-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
                        <div>
                          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-brown/65">
                            {t('collection.from')}
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-charcoal">
                            {formatRupiah(product.price ?? 68000)}
                          </p>
                          <p className="mt-0.5 font-mono text-[8px] font-normal uppercase tracking-wider text-brown/55">
                            {language === 'id' ? 'harga simulasi' : 'simulated price'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDetail(product)}
                          className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-bold text-chili hover:text-chili-dark"
                        >
                          {t('collection.view')}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className={`flex flex-col gap-2 ${isWide ? 'sm:flex-row' : 'xl:flex-row'}`}>
                        <button
                          type="button"
                          onClick={() => onAddToCart(product)}
                          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-chili px-4 text-[11px] font-bold text-paper hover:bg-chili-dark sm:text-xs"
                        >
                          <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {t('collection.add')}
                        </button>
                        <a
                          href={productHref(product)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => onOrder(product)}
                          className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-brown/20 px-4 text-[11px] font-bold text-charcoal hover:border-chili/35 hover:text-chili sm:text-xs"
                        >
                          {t('collection.order')}
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </SlideReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
