import { ArrowUpRight, Rotate3d } from 'lucide-react'
import { menuProducts, localizedProduct, type MenuProduct } from '../../data/kedaiMamaLia'
import { useLanguage } from '../../i18n/LanguageContext'
import Cup3D from '../showcase/Cup3D'

interface OrderPickerProps {
  onOpenDetail: (productId: string) => void
}

/** Visible crop box of a product PNG as fractions of the 1414×2000 asset */
const cropAspect = (crop: MenuProduct['crop']) => (crop.w * 1414) / (crop.h * 2000)

const cropStyle = (crop: MenuProduct['crop']) => ({
  left: `${(-crop.x / crop.w) * 100}%`,
  top: `${(-crop.y / crop.h) * 100}%`,
  width: `${100 / crop.w}%`,
  height: `${100 / crop.h}%`,
})

/**
 * "Pilih pesanan" — 5 makanan di atas, 5 minuman di bawah, kartu seragam.
 * Media bersih tanpa latar kayu: makanan tampil sebagai foto utuh,
 * minuman memakai gelas 3D yang bisa diputar dengan drag.
 *
 * The product PNG is drawn inside a box whose aspect ratio equals the
 * visible crop, with `object-fit: contain`, so nothing is ever cut off.
 */
export default function OrderPicker({ onOpenDetail }: OrderPickerProps) {
  const { language, t } = useLanguage()
  const foods = menuProducts.filter((product) => product.category === 'makanan')
  const drinks = menuProducts.filter((product) => product.category === 'minuman')

  const renderCard = (product: MenuProduct) => {
    const copy = localizedProduct(product, language)
    const isDrink = product.category === 'minuman'
    return (
      <article
        key={product.id}
        className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-brown/14 bg-paper text-left shadow-[0_24px_60px_-46px_rgb(36_28_24/50%)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_36px_80px_-42px_rgb(36_28_24/60%)]"
      >
        {/* Media: clean surface, product as the focal point */}
        <div className={`km-pick__media${isDrink ? ' km-pick__media--drink' : ''}`}>
          <div className="km-pick__box">
            <div className="km-pick__frame" style={{ ['--ar' as string]: cropAspect(product.crop) }}>
              {isDrink ? (
                <Cup3D
                  src={product.image}
                  label={product.name}
                  className="km-pick__cup"
                  crop={product.crop}
                />
              ) : (
                <button
                  type="button"
                  aria-label={`${t('picker.view')} — ${product.name}`}
                  onClick={() => onOpenDetail(product.id)}
                  className="km-pick__hit"
                >
                  <div className="km-crop-slot" style={cropStyle(product.crop)}>
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                      className="km-pick__img"
                    />
                  </div>
                </button>
              )}
            </div>
          </div>
          {isDrink && (
            <span className="km-pick__hint">
              <Rotate3d className="h-3 w-3" aria-hidden="true" />
              {t('picker.drag')}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
          <span className="font-mono text-[0.54rem] uppercase tracking-[0.18em] text-chili sm:text-[0.56rem]">
            {copy.origin ?? t('showcase.menuMinuman')}
          </span>
          <h4 className="font-display text-[1.2rem] font-semibold leading-tight tracking-[-0.02em] text-charcoal sm:text-[1.45rem]">
            {product.name}
          </h4>
          <p className="text-[0.74rem] leading-5 text-brown/85 sm:text-[0.78rem] sm:leading-6">{copy.subtitle}</p>
          <button
            type="button"
            onClick={() => onOpenDetail(product.id)}
            className="mt-auto inline-flex items-center gap-1.5 self-start pt-3 text-[0.74rem] font-bold text-chili hover:text-chili-dark"
          >
            {t('picker.view')}
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </article>
    )
  }

  return (
    <section id="pesanan" className="section-padding border-t border-brown/15 bg-ivory">
      <div className="site-container">
        <header className="km-picker__head mb-8 sm:mb-10">
          <div>
            <p className="eyebrow">{t('picker.eyebrow')}</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,5.2vw,4.8rem)] leading-[0.94] tracking-[-0.045em] text-charcoal">
              {t('picker.titleLead')} <em className="italic text-chili">{t('picker.titleAccent')}</em>
            </h2>
          </div>
          <p className="km-picker__lede">{t('picker.lede')}</p>
        </header>

        <div className="km-picker__group">
          <h3 className="km-picker__label">
            <span>{t('picker.foodGroup')}</span>
            <span className="h-px flex-1 bg-brown/20" aria-hidden="true" />
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-5">{foods.map(renderCard)}</div>
        </div>

        <div className="km-picker__group mt-10">
          <h3 className="km-picker__label">
            <span>{t('picker.drinkGroup')}</span>
            <span className="h-px flex-1 bg-brown/20" aria-hidden="true" />
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-5">{drinks.map(renderCard)}</div>
        </div>
      </div>
    </section>
  )
}