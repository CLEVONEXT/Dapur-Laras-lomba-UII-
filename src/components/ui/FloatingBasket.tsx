import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { menuCutoutSrc, useCart } from '../../context/CartContext'
import { useLanguage } from '../../i18n/LanguageContext'

/**
 * Slots for up to 6 selected products peeking out from inside the woven basket.
 * Ordered so the first items sit deeper and later items fan out playfully.
 */
const BASKET_SLOTS: Array<{
  left: string
  bottom: string
  width: string
  rotate: number
  zIndex: number
}> = [
  { left: '28%', bottom: '36%', width: '44%', rotate: -10, zIndex: 12 },
  { left: '54%', bottom: '36%', width: '44%', rotate: 11, zIndex: 13 },
  { left: '41%', bottom: '39%', width: '46%', rotate: -2, zIndex: 14 },
  { left: '19%', bottom: '38%', width: '38%', rotate: -18, zIndex: 11 },
  { left: '63%', bottom: '38%', width: '38%', rotate: 18, zIndex: 11 },
  { left: '42%', bottom: '43%', width: '40%', rotate: 5, zIndex: 10 },
]

/**
 * Clips the foreground basket image along the curved front woven rim so
 * products rendered behind this layer appear genuinely tucked INSIDE the basket.
 */
const FRONT_RIM_CLIP =
  'polygon(0% 49%, 8% 54%, 19% 59%, 34% 62.5%, 50% 63.8%, 66% 62.5%, 81% 59%, 92% 54%, 100% 49%, 100% 100%, 0% 100%)'

export function FloatingBasket() {
  const { items, totalCount, openCart, flyingItems, basketBumpCount, basketRef } = useCart()
  const { language } = useLanguage()
  const reduced = Boolean(useReducedMotion())
  const isId = language === 'id'

  // Show up to 6 distinct selected products peeking inside the basket
  const visibleItems = items.slice(-6)

  return (
    <>
      {/* Flying products arcing into the basket */}
      <div className="pointer-events-none fixed inset-0 z-[75]" aria-hidden="true">
        <AnimatePresence>
          {flyingItems.map((fly) => {
            const peakY = Math.min(fly.startY, fly.targetY) - 110
            return (
              <motion.div
                key={fly.key}
                initial={{
                  x: fly.startX - 36,
                  y: fly.startY - 36,
                  scale: 1,
                  opacity: 1,
                  rotate: -8,
                }}
                animate={
                  reduced
                    ? {
                        x: fly.targetX - 36,
                        y: fly.targetY - 36,
                        scale: 0.35,
                        opacity: 0,
                      }
                    : {
                        x: [fly.startX - 36, (fly.startX + fly.targetX) / 2 - 36, fly.targetX - 36],
                        y: [fly.startY - 36, peakY - 36, fly.targetY - 36],
                        scale: [1, 1.08, 0.36],
                        opacity: [1, 1, 0.2],
                        rotate: [-8, 12, 24],
                      }
                }
                exit={{ opacity: 0, scale: 0.2 }}
                transition={{
                  duration: reduced ? 0.18 : 0.7,
                  times: reduced ? undefined : [0, 0.42, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="fixed left-0 top-0 h-[72px] w-[72px]"
              >
                <img
                  src={menuCutoutSrc(fly.product.id)}
                  alt=""
                  draggable="false"
                  className="h-full w-full object-contain drop-shadow-[0_14px_18px_rgb(0_0_0/42%)]"
                />
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Floating woven basket cart button — bottom-right corner */}
      <motion.button
        ref={basketRef}
        type="button"
        onClick={openCart}
        aria-label={
          isId
            ? `Buka keranjang (${totalCount} item)`
            : `Open cart (${totalCount} items)`
        }
        title={isId ? 'Keranjang pesanan' : 'Order basket'}
        key={basketBumpCount === 0 ? 'basket-static' : `basket-${basketBumpCount}`}
        initial={basketBumpCount > 0 && !reduced ? { scale: 1 } : false}
        animate={
          basketBumpCount > 0 && !reduced
            ? { scale: [1, 1.18, 0.92, 1.05, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        whileHover={reduced ? undefined : { scale: 1.06, y: -3 }}
        whileTap={reduced ? undefined : { scale: 0.95 }}
        className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] right-3 z-[60] h-[68px] w-[66px] cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chili sm:bottom-[calc(5.6rem+env(safe-area-inset-bottom,0px))] sm:right-5 sm:h-[82px] sm:w-[80px] lg:bottom-6 lg:right-6 lg:h-[94px] lg:w-[92px]"
      >
        <span className="relative block h-full w-full drop-shadow-[0_14px_18px_rgb(0_0_0/44%)]">
          {/* Layer 1: Full woven basket (handle + back wall) */}
          <img
            src="/images/basket-cart.png"
            alt=""
            draggable="false"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-contain"
          />

          {/* Layer 2: Products sitting inside the basket opening */}
          <span
            className="pointer-events-none absolute inset-0 z-10"
            aria-hidden="true"
          >
            <AnimatePresence>
              {visibleItems.map(({ product }, index) => {
                const slot = BASKET_SLOTS[index % BASKET_SLOTS.length]
                return (
                  <motion.img
                    key={product.id}
                    src={menuCutoutSrc(product.id)}
                    alt=""
                    draggable="false"
                    initial={reduced ? { opacity: 0, x: '-50%' } : { opacity: 0, x: '-50%', y: -22, scale: 0.45 }}
                    animate={{
                      opacity: 1,
                      x: '-50%',
                      y: 0,
                      scale: 1,
                      rotate: slot.rotate,
                    }}
                    exit={reduced ? { opacity: 0, x: '-50%' } : { opacity: 0, x: '-50%', scale: 0.3, y: -10 }}
                    transition={{
                      type: 'spring',
                      stiffness: 340,
                      damping: 22,
                    }}
                    style={{
                      left: slot.left,
                      bottom: slot.bottom,
                      width: slot.width,
                      zIndex: slot.zIndex,
                    }}
                    className="pointer-events-none absolute aspect-square select-none object-contain drop-shadow-[0_4px_6px_rgb(0_0_0/35%)]"
                  />
                )
              })}
            </AnimatePresence>
          </span>

          {/* Layer 3: Clipped front woven rim overlapping the lower part of the products */}
          <img
            src="/images/basket-cart.png"
            alt=""
            draggable="false"
            style={{ clipPath: FRONT_RIM_CLIP }}
            className="pointer-events-none absolute inset-0 z-20 h-full w-full select-none object-contain"
          />

          {/* Layer 4: Item counter badge */}
          <AnimatePresence>
            {totalCount > 0 && (
              <motion.span
                key={`count-${totalCount}`}
                initial={reduced ? false : { scale: 0.6 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 460, damping: 20 }}
                className="absolute right-0 top-1 z-30 grid h-[1.45rem] min-w-[1.45rem] place-items-center rounded-full border-2 border-paper bg-chili px-1 font-mono text-[0.68rem] font-bold leading-none text-paper shadow-md"
              >
                {totalCount > 99 ? '99+' : totalCount}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </motion.button>
    </>
  )
}
