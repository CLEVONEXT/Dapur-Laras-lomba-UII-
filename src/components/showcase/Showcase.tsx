import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MoveHorizontal,
  UtensilsCrossed,
} from 'lucide-react'
import { menuProducts, localizedProduct } from '../../data/kedaiMamaLia'
import { useLanguage } from '../../i18n/LanguageContext'
import WoodBackdrop from './WoodBackdrop'
import Cup3D from './Cup3D'
import ProductDetail from './ProductDetail'
import './showcase.css'

const EASE = [0.22, 1, 0.36, 1] as const
const AUTOPLAY_MS = 6500
const SWIPE_THRESHOLD = 56

export interface ShowcaseProps {
  /** Pause autoplay while an overlay is open */
  paused?: boolean
  /** Controlled index (used by navbar search / detail shortcut) */
  activeIndex?: number
  onActiveIndexChange?: (index: number) => void
  detailOpen?: boolean
  onDetailOpenChange?: (open: boolean) => void
}

type Direction = 1 | -1

/**
 * Maps the visible crop of a 1414×2000 transparent PNG into a full-bleed slot,
 * so every photo fills the same frame without its baked-in empty margins.
 */
const cropStyle = (crop: { x: number; y: number; w: number; h: number }) => ({
  left: `${(-crop.x / crop.w) * 100}%`,
  top: `${(-crop.y / crop.h) * 100}%`,
  width: `${100 / crop.w}%`,
  height: `${100 / crop.h}%`,
})

/** Pixel aspect ratio of the visible product box inside the 1414×2000 asset */
const cropAspect = (crop: { w: number; h: number }) => (crop.w * 1414) / (crop.h * 2000)

export default function Showcase({
  paused = false,
  activeIndex,
  onActiveIndexChange,
  detailOpen: detailOpenProp,
  onDetailOpenChange,
}: ShowcaseProps) {
  const reduced = useReducedMotion()
  const { language, t } = useLanguage()
  const [internalIndex, setInternalIndex] = useState(0)
  const index = activeIndex ?? internalIndex
  const [internalDetailOpen, setInternalDetailOpen] = useState(false)
  const detailOpen = detailOpenProp ?? internalDetailOpen
  const setDetailOpen = onDetailOpenChange ?? setInternalDetailOpen
  const [direction, setDirection] = useState<Direction>(1)
  const [expanded, setExpanded] = useState(false)
  const [interacted, setInteracted] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [inView, setInView] = useState(true)
  const [dragOffset, setDragOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [artMissing, setArtMissing] = useState(false)

  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const dragState = useRef({ active: false, startX: 0, startY: 0, locked: null as null | 'x' | 'y' })
  const product = menuProducts[index]
  const copy = localizedProduct(product, language)
  const isFood = product.category === 'makanan'

  const setIndex = useCallback(
    (next: number) => {
      if (onActiveIndexChange) onActiveIndexChange(next)
      else setInternalIndex(next)
    },
    [onActiveIndexChange],
  )

  const goTo = useCallback(
    (next: number, dir?: Direction) => {
      const count = menuProducts.length
      const normalized = ((next % count) + count) % count
      setIndex(normalized)
      setDirection(dir ?? (normalized > (activeIndex ?? internalIndex) ? 1 : -1))
      setExpanded(false)
    },
    [setIndex, activeIndex, internalIndex],
  )

  const step = useCallback(
    (delta: Direction) => {
      goTo(index + delta, delta)
      setInteracted(true)
    },
    [goTo, index],
  )

  // Keyboard navigation while the showcase is on screen
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (detailOpen) return
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      if (!inView) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        step(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        step(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step, detailOpen, inView])

  // Pause autoplay when the showcase leaves the viewport
  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.2 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Optional gentle autoplay: stops after any interaction, on hover, or when reduced motion is set
  useEffect(() => {
    if (reduced || paused || detailOpen || hovering || interacted || !inView) return
    const timer = window.setTimeout(() => {
      setDirection(1)
      setIndex((index + 1) % menuProducts.length)
      setExpanded(false)
    }, AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [index, reduced, paused, detailOpen, hovering, interacted, inView, setIndex])

  // Lock body scroll while the detail modal is open
  useEffect(() => {
    if (!detailOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDetailOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [detailOpen, setDetailOpen])

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    // Let buttons, links and the 3D cup handle their own gestures
    if ((event.target as HTMLElement).closest('button, a, canvas')) return
    dragState.current = { active: true, startX: event.clientX, startY: event.clientY, locked: null }
    setDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current
    if (stage) {
      const rect = stage.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      stage.style.setProperty('--tilt-x', `${(-py * 10).toFixed(2)}deg`)
      stage.style.setProperty('--tilt-y', `${(px * 14).toFixed(2)}deg`)
      stage.style.setProperty('--glow-x', `${(px * 60 + 50).toFixed(1)}%`)
      stage.style.setProperty('--glow-y', `${(py * 60 + 50).toFixed(1)}%`)
    }

    const drag = dragState.current
    if (!drag.active) return
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY
    if (!drag.locked) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) drag.locked = 'x'
      else if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) drag.locked = 'y'
    }
    if (drag.locked === 'x') {
      setDragOffset(Math.max(-160, Math.min(160, dx)))
    }
  }

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current
    if (!drag.active) return
    const dx = event.clientX - drag.startX
    drag.active = false
    setDragging(false)
    setDragOffset(0)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    if (drag.locked === 'x' && Math.abs(dx) > SWIPE_THRESHOLD) {
      step(dx < 0 ? 1 : -1)
    }
  }

  const resetTilt = () => {
    const stage = stageRef.current
    if (!stage) return
    stage.style.setProperty('--tilt-x', '0deg')
    stage.style.setProperty('--tilt-y', '0deg')
  }

  const progress = useMemo(() => (index + 1) / menuProducts.length, [index])

  return (
    <section id="menu" ref={sectionRef} className="km-showcase section-padding">
      <div className="site-container">
        <header className="km-showcase__head">
          <div>
            <p className="eyebrow">{t('showcase.eyebrow')}</p>
            <h2 className="km-showcase__title">
              {t('showcase.titleLead')} <em>{t('showcase.titleAccent')}</em>
            </h2>
          </div>
          <p className="km-showcase__lede">{t('showcase.lede')}</p>
        </header>

        <div
          className={`km-showcase__card${dragging ? ' is-dragging' : ''}`}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => {
            setHovering(false)
            resetTilt()
          }}
        >
          {/* LEFT — immersive product visual */}
          <div
            ref={stageRef}
            className="km-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label={t('showcase.carousel')}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onPointerLeave={resetTilt}
          >
            {/* Wooden backdrop: outgoing wood fades out under the incoming one */}
            <div className="km-stage__bg" style={{ zIndex: 0 }}>
              <WoodBackdrop product={product} />
            </div>
            <AnimatePresence initial={false}>
              <motion.div
                key={`bg-${product.id}`}
                className="km-stage__bg"
                style={{ zIndex: 1 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <WoodBackdrop product={product} />
              </motion.div>
            </AnimatePresence>

            <div className="km-stage__vignette" aria-hidden="true" />
            <div
              className="km-stage__glow"
              style={{ background: `radial-gradient(circle, ${product.accent}55, transparent 68%)` }}
              aria-hidden="true"
            />

            <div className="km-stage__top">
              <span className="km-pill">
                <span className="km-pill__dot" style={{ background: product.accent }} />
                {isFood ? t('showcase.makanan') : t('showcase.minuman')}
              </span>
              <span className="km-hint">
                <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                {isFood ? t('showcase.hintFood') : t('showcase.hintDrink')}
              </span>
            </div>

            <div className="km-stage__food-wrap">
              <AnimatePresence
                initial={false}
                mode="wait"
                custom={direction}
                onExitComplete={() => setArtMissing(false)}
              >
                <motion.div
                  key={product.id}
                  className="km-stage__food"
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 110, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -110, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  {isFood ? (
                    !artMissing && (
                      <div
                        className="km-food-frame km-food-frame--dish"
                        style={{ ['--ar' as string]: cropAspect(product.crop) }}
                      >
                        <div className="km-crop-slot" style={cropStyle(product.crop)}>
                          <img
                            src={product.image}
                            alt={product.name}
                            draggable="false"
                            onError={() => setArtMissing(true)}
                            className="km-food km-food--dish"
                          />
                        </div>
                      </div>
                    )
                  ) : (
                    <div
                      className="km-food-frame km-food-frame--cup"
                      style={{ ['--ar' as string]: cropAspect(product.crop) }}
                    >
                      <div className="km-crop-slot" style={cropStyle(product.crop)}>
                        <Cup3D
                          src={product.image}
                          label={product.name}
                          className="km-food km-food--cup"
                          onInteract={() => setInteracted(true)}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="km-stage__caption">
              <span className="km-stage__eyebrow">{copy.origin ?? t('showcase.menuMinuman')}</span>
              <h3 className="km-stage__name">{product.name}</h3>
            </div>

            <div className="km-stage__controls">
              <button
                type="button"
                className="km-arrow"
                aria-label={t('showcase.prev')}
                onClick={() => step(-1)}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="km-arrow"
                aria-label={t('showcase.next')}
                onClick={() => step(1)}
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="km-progress" aria-hidden="true">
              <div className="km-progress__track">
                <motion.span
                  className="km-progress__bar"
                  animate={{ width: `${progress * 100}%` }}
                  transition={{ duration: 0.55, ease: EASE }}
                  style={{ background: product.accent }}
                />
              </div>
            </div>

            {dragOffset !== 0 && (
              <div
                className="km-stage__drag-ghost"
                aria-hidden="true"
                style={{
                  transform: `translateX(${dragOffset * 0.35}px)`,
                  opacity: Math.min(0.5, Math.abs(dragOffset) / 200),
                }}
              />
            )}
          </div>

          {/* RIGHT — editorial information panel */}
          <aside className="km-panel" aria-live="polite">
            <div className="km-panel__inner">
              <p className="km-panel__origin">
                {copy.origin ? (
                  <>
                    <span className="km-panel__origin-label">{t('showcase.originLabel')}</span>
                    {copy.origin}
                  </>
                ) : (
                  t('showcase.menuMinuman')
                )}
              </p>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <h3 className="km-panel__name">{product.name}</h3>
                  <p className="km-panel__subtitle">{copy.subtitle}</p>
                  <p className="km-panel__desc">{copy.description}</p>
                </motion.div>
              </AnimatePresence>

              <div className="km-panel__notes">
                <span className="km-panel__label">{t('showcase.flavourLabel')}</span>
                <div className="km-notes">
                  {copy.flavourNotes.map((note) => (
                    <span key={note} className="km-note">
                      {note}
                    </span>
                  ))}
                </div>
                <div
                  className="km-intensity"
                  aria-label={`${t('showcase.intensity')} ${product.intensity}/5`}
                >
                  {Array.from({ length: 5 }).map((_, dot) => (
                    <span
                      key={dot}
                      className={`km-intensity__dot${dot < product.intensity ? ' is-on' : ''}`}
                      style={dot < product.intensity ? { background: product.accent } : undefined}
                    />
                  ))}
                </div>
              </div>

              <dl className="km-panel__facts">
                <div>
                  <dt>{t('showcase.categoryLabel')}</dt>
                  <dd>
                    <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                    {isFood ? t('showcase.makanan') : t('showcase.minuman')}
                  </dd>
                </div>
                <div>
                  <dt>{t('showcase.servingLabel')}</dt>
                  <dd>{copy.serving}</dd>
                </div>
              </dl>

              <button
                type="button"
                className={`km-expand${expanded ? ' is-open' : ''}`}
                aria-expanded={expanded}
                onClick={() => setExpanded((value) => !value)}
              >
                <span>{expanded ? t('showcase.collapse') : t('showcase.expand')}</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.34, ease: EASE }}
                    className="km-expand__body"
                  >
                    <p>{copy.detail}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <button type="button" className="km-cta" onClick={() => setDetailOpen(true)}>
                <span>{copy.orderLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>

        {/* Thumbnail rail */}
        <nav className="km-rail" aria-label={t('showcase.rail')}>
          {menuProducts.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              className={`km-rail__item${itemIndex === index ? ' is-active' : ''}`}
              aria-current={itemIndex === index}
              aria-label={item.name}
              onClick={() => {
                goTo(itemIndex)
                setInteracted(true)
              }}
            >
              <span className="km-rail__thumb">
                <img src={item.image} alt="" loading="lazy" draggable="false" />
              </span>
              <span className="km-rail__name">{item.name}</span>
              <span
                className="km-rail__line"
                style={itemIndex === index ? { background: item.accent } : undefined}
              />
            </button>
          ))}
        </nav>
      </div>

      <ProductDetail
        product={detailOpen ? product : null}
        onClose={() => setDetailOpen(false)}
        onPrev={() => goTo(index - 1, -1)}
        onNext={() => goTo(index + 1, 1)}
      />
    </section>
  )
}