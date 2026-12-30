import { ArrowUpRight, Check, ShoppingBag } from 'lucide-react'
import { menuProducts, localizedProduct, type MenuProduct } from '../../data/kedaiMamaLia'
import { formatRupiah, useCart } from '../../context/CartContext'
import { useLanguage } from '../../i18n/LanguageContext'
import Cup3D from '../showcase/Cup3D'
import { Tilt3DCard } from '../ui/Tilt3DCard'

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
  const { addItem, lastAddedId, totalCount, openCart } = useCart()
  const foods = menuProducts.filter((product) => product.category === 'makanan')
  const drinks = menuProducts.filter((product) => product.category === 'minuman')

  const renderCard = (product: MenuProduct) => {
    const copy = localizedProduct(product, language)
    const isDrink = product.category === 'minuman'
    const justAdded = lastAddedId === product.id
    return (
      <Tilt3DCard
        key={product.id}
        as="article"
        maxTilt={11}
        lift={-6}
        scale={1.03}
        glareOpacity={0.34}
        className="km-pick-card group relative flex h-full flex-col text-left"
      >
        {/* Vintage torn parchment sheet behind the card content */}
        <img
          src="/images/parchment-card.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          draggable="false"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-fill"
        />

        {/* Media: product placed directly on the parchment */}
        <div className={`km-pick__media relative z-10${isDrink ? ' km-pick__media--drink' : ''}`}>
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
        </div>

        <div className="relative z-10 flex flex-1 flex-col gap-1 px-3.5 pb-7 pt-1.5 sm:px-5 sm:pb-9 sm:pt-2.5">
          <span className="font-mono text-[0.54rem] font-semibold uppercase tracking-[0.16em] text-[#7a1d1d] sm:text-[0.56rem] sm:tracking-[0.18em]">
            {copy.origin ?? t('showcase.menuMinuman')}
          </span>
          <h4 className="font-display text-[1.18rem] font-semibold leading-tight tracking-[-0.02em] text-[#241812] sm:text-[1.45rem]">
            {product.name}
          </h4>
          <p className="text-[0.74rem] leading-5 text-[#4a3224] sm:text-[0.78rem] sm:leading-6">{copy.subtitle}</p>
          {typeof product.price === 'number' && (
            <p className="mt-1 font-mono text-[0.82rem] font-bold text-[#241812] sm:text-[0.88rem]">
              {formatRupiah(product.price)}
            </p>
          )}
          <div className="mt-auto flex flex-col-reverse items-stretch gap-2 pt-3 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between sm:pr-1">
            <button
              type="button"
              onClick={() => onOpenDetail(product.id)}
              className="inline-flex min-h-[2rem] items-center justify-center gap-1 text-[0.72rem] font-bold text-[#4a3224] hover:text-[#7a1d1d] min-[480px]:justify-start"
            >
              {t('picker.view')}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={(event) => addItem(product.id, event.currentTarget)}
              aria-label={
                language === 'id'
                  ? `Tambah ${product.name} ke keranjang`
                  : `Add ${product.name} to cart`
              }
              className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full px-3.5 text-[0.72rem] font-bold shadow-sm transition-colors sm:h-8 sm:px-3 sm:text-[0.68rem] ${
                justAdded
                  ? 'bg-sage text-paper'
                  : 'bg-chili text-paper hover:bg-chili-dark'
              }`}
            >
              {justAdded ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{justAdded ? (language === 'id' ? 'Ditambah' : 'Added') : t('picker.add')}</span>
            </button>
          </div>
        </div>
      </Tilt3DCard>
    )
  }

  return (
    <section
      id="pesanan"
      className="section-padding relative overflow-hidden border-t border-brown/20 bg-espresso"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/pesanan-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center lg:object-left"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/55 via-espresso/28 to-espresso/52" />
      </div>
      <div className="site-container relative z-10">
        <header className="km-picker__head mb-8 sm:mb-10">
          <div>
            <p className="eyebrow !text-[#f0c28a] drop-shadow-[0_1px_4px_rgb(0_0_0/55%)]">{t('picker.eyebrow')}</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,8.5vw,4.8rem)] leading-[0.95] tracking-[-0.04em] text-ivory drop-shadow-[0_4px_16px_rgb(0_0_0/48%)] sm:tracking-[-0.045em]">
              {t('picker.titleLead')} <em className="italic text-[#f0c28a]">{t('picker.titleAccent')}</em>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-4 sm:items-end">
            <p className="km-picker__lede !text-ivory/88 drop-shadow-[0_2px_8px_rgb(0_0_0/50%)]">{t('picker.lede')}</p>
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/35 bg-paper px-4 py-2 text-[0.78rem] font-bold text-charcoal shadow-md hover:border-[#f0c28a] hover:text-chili"
            >
              <ShoppingBag className="h-4 w-4 text-chili" aria-hidden="true" />
              <span>{language === 'id' ? 'Keranjang' : 'Cart'}</span>
              {totalCount > 0 && (
                <span className="grid min-w-[1.25rem] h-[1.25rem] place-items-center rounded-full bg-chili px-1 font-mono text-[0.62rem] font-bold text-paper">
                  {totalCount > 99 ? '99+' : totalCount}
                </span>
              )}
            </button>
          </div>
        </header>

        <div className="km-picker__group">
          <h3 className="km-picker__label !text-ivory/90 drop-shadow-[0_1px_4px_rgb(0_0_0/60%)]">
            <span>{t('picker.foodGroup')}</span>
            <span className="h-px flex-1 bg-ivory/35" aria-hidden="true" />
          </h3>
          <div className="grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{foods.map(renderCard)}</div>
        </div>

        <div className="km-picker__group mt-10">
          <h3 className="km-picker__label !text-ivory/90 drop-shadow-[0_1px_4px_rgb(0_0_0/60%)]">
            <span>{t('picker.drinkGroup')}</span>
            <span className="h-px flex-1 bg-ivory/35" aria-hidden="true" />
          </h3>
          <div className="grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{drinks.map(renderCard)}</div>
        </div>
      </div>
    </section>
  )
}