import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Eye,
  LayoutGrid,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react'
import { menuProducts, localizedProduct, type MenuCategory } from '../../data/kedaiMamaLia'
import { formatRupiah, useCart } from '../../context/CartContext'
import { useLanguage } from '../../i18n/LanguageContext'
import Cup3D from './Cup3D'
import ProductDetail from './ProductDetail'
import WoodBackdrop from './WoodBackdrop'
import { Tilt3DCard } from '../ui/Tilt3DCard'
import './showcase.css'

const EASE = [0.22, 1, 0.36, 1] as const
const AUTOPLAY_MS = 7500
const SWIPE_THRESHOLD = 52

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
type CategoryFilter = 'semua' | MenuCategory
type InfoTab = 'overview' | 'notes'

/**
 * Maps the visible crop of a 1414×2000 transparent PNG into a tight box,
 * so every photo fills its frame cleanly with zero distortion or empty margins.
 */
const cropStyle = (crop: { x: number; y: number; w: number; h: number }) => ({
  left: `${(-crop.x / crop.w) * 100}%`,
  top: `${(-crop.y / crop.h) * 100}%`,
  width: `${100 / crop.w}%`,
  height: `${100 / crop.h}%`,
})

/** Pixel aspect ratio of the visible product box inside the 1414×2000 asset */
const cropAspect = (crop: { w: number; h: number }) => (crop.w * 1414) / (crop.h * 2000)

/** Split a dish name into a bold 2-line display title like the reference */
function splitTitle(name: string): [string, string] {
  const words = name.trim().split(/\s+/)
  if (words.length <= 1) return [name, '']
  if (words.length === 2) return [words[0], words[1]]
  return [words.slice(0, 1).join(' '), words.slice(1).join(' ')]
}

/** Arc rotation variants mimicking the swinging plate transition in the video */
const arcVariants = {
  enter: ({ dir, reduced }: { dir: Direction; reduced: boolean }) =>
    reduced
      ? { opacity: 0 }
      : {
          opacity: 0,
          x: dir * 90,
          y: -70,
          rotate: dir * 28,
          scale: 0.86,
        },
  center: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
  },
  exit: ({ dir, reduced }: { dir: Direction; reduced: boolean }) =>
    reduced
      ? { opacity: 0 }
      : {
          opacity: 0,
          x: dir * -110,
          y: -52,
          rotate: dir * -32,
          scale: 0.84,
        },
}

export default function Showcase({
  paused = false,
  activeIndex,
  onActiveIndexChange,
  detailOpen: detailOpenProp,
  onDetailOpenChange,
}: ShowcaseProps) {
  const reduced = Boolean(useReducedMotion())
  const { language, t } = useLanguage()
  const { addItem, lastAddedId } = useCart()
  const [internalIndex, setInternalIndex] = useState(0)
  const index = activeIndex ?? internalIndex
  const [internalDetailOpen, setInternalDetailOpen] = useState(false)
  const detailOpen = detailOpenProp ?? internalDetailOpen
  const setDetailOpen = onDetailOpenChange ?? setInternalDetailOpen

  const [direction, setDirection] = useState<Direction>(1)
  const [filter, setFilter] = useState<CategoryFilter>('semua')
  const [infoTab, setInfoTab] = useState<InfoTab>('overview')
  const [interacted, setInteracted] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [inView, setInView] = useState(true)
  const [artMissing, setArtMissing] = useState(false)

  const sectionRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const dragState = useRef({ active: false, startX: 0, startY: 0, locked: null as null | 'x' | 'y' })

  const visibleIndices = useMemo(() => {
    if (filter === 'semua') return menuProducts.map((_, i) => i)
    return menuProducts
      .map((item, i) => (item.category === filter ? i : -1))
      .filter((i) => i >= 0)
  }, [filter])

  const product = menuProducts[index] ?? menuProducts[0]
  const copy = localizedProduct(product, language)
  const isFood = product.category === 'makanan'
  const [titleTop, titleBottom] = useMemo(() => splitTitle(product.name), [product.name])
  const justAdded = lastAddedId === product.id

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
      const prev = activeIndex ?? internalIndex
      setIndex(normalized)
      setDirection(dir ?? (normalized >= prev ? 1 : -1))
      setArtMissing(false)
    },
    [setIndex, activeIndex, internalIndex],
  )

  const stepFiltered = useCallback(
    (delta: Direction) => {
      const pos = visibleIndices.indexOf(index)
      const safePos = pos >= 0 ? pos : 0
      const nextPos = (safePos + delta + visibleIndices.length) % visibleIndices.length
      goTo(visibleIndices[nextPos], delta)
      setInteracted(true)
    },
    [visibleIndices, index, goTo],
  )

  // Keep the active thumbnail gently scrolled into view inside the horizontal strip
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    const activeBtn = rail.querySelector<HTMLButtonElement>(`[data-menu-idx="${index}"]`)
    if (!activeBtn) return
    const railRect = rail.getBoundingClientRect()
    const btnRect = activeBtn.getBoundingClientRect()
    if (btnRect.left < railRect.left + 8 || btnRect.right > railRect.right - 8) {
      activeBtn.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', inline: 'center', block: 'nearest' })
    }
  }, [index, filter, reduced])

  // Keyboard arrows while showcase is visible
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (detailOpen) return
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      if (!inView) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        stepFiltered(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        stepFiltered(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [stepFiltered, detailOpen, inView])

  // Pause autoplay when offscreen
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

  // Gentle autoplay before user interacts
  useEffect(() => {
    if (reduced || paused || detailOpen || hovering || interacted || !inView) return
    const timer = window.setTimeout(() => {
      const pos = visibleIndices.indexOf(index)
      const nextIdx = visibleIndices[(pos + 1) % visibleIndices.length]
      setDirection(1)
      setIndex(nextIdx)
    }, AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [index, reduced, paused, detailOpen, hovering, interacted, inView, visibleIndices, setIndex])

  // Lock body scroll when detail modal is open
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

  const onFilterChange = (next: CategoryFilter) => {
    setFilter(next)
    setInteracted(true)
    if (next === 'semua') return
    if (product.category !== next) {
      const first = menuProducts.findIndex((item) => item.category === next)
      if (first >= 0) goTo(first, 1)
    }
  }

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if ((event.target as HTMLElement).closest('button, a, canvas')) return
    dragState.current = { active: true, startX: event.clientX, startY: event.clientY, locked: null }
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current
    if (!drag.active) return
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY
    if (!drag.locked) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) drag.locked = 'x'
      else if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) drag.locked = 'y'
    }
  }

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current
    if (!drag.active) return
    const dx = event.clientX - drag.startX
    drag.active = false
    if (drag.locked === 'x' && Math.abs(dx) > SWIPE_THRESHOLD) {
      stepFiltered(dx < 0 ? 1 : -1)
    }
  }

  const rankLabel = `#${String(index + 1).padStart(2, '0')} · ${
    copy.origin ?? (isFood ? t('showcase.makanan') : t('showcase.minuman'))
  }`

  const filterOptions: Array<{ id: CategoryFilter; label: string; icon: typeof LayoutGrid }> = [
    { id: 'semua', label: language === 'id' ? 'Semua' : 'All', icon: LayoutGrid },
    { id: 'makanan', label: t('showcase.makanan'), icon: UtensilsCrossed },
    { id: 'minuman', label: t('showcase.minuman'), icon: Coffee },
  ]

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="km-showcase section-padding"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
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

        {/* Main editorial stage with static wood backdrop */}
        <div
          className="km-arc-board"
          role="region"
          aria-roledescription="carousel"
          aria-label={t('showcase.carousel')}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          {/* Static wooden backdrop: never changes when switching products */}
          <div className="km-arc-wood" aria-hidden="true">
            <WoodBackdrop product={{ woodBg: '/background_kayu_01.png', accent: '#7F2020' }} dim />
          </div>

          <div className="km-arc-grid">
            {/* LEFT — Rotating dish / spinnable 3D cup */}
            <div className="km-arc-visual">
              <div className="km-arc-stage">
                <AnimatePresence
                  mode="wait"
                  initial={false}
                  custom={{ dir: direction, reduced }}
                  onExitComplete={() => setArtMissing(false)}
                >
                  <motion.div
                    key={product.id}
                    className="km-arc-item"
                    custom={{ dir: direction, reduced }}
                    variants={arcVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: reduced ? 0.12 : 0.56, ease: EASE }}
                  >
                    {isFood ? (
                      !artMissing && (
                        <Tilt3DCard
                          maxTilt={14}
                          lift={-8}
                          scale={1.06}
                          glareOpacity={0}
                          className="flex h-full w-full items-center justify-center"
                        >
                          <div
                            className="km-arc-frame km-arc-frame--dish"
                            style={{ ['--ar' as string]: cropAspect(product.crop) }}
                          >
                            <div className="km-crop-slot" style={cropStyle(product.crop)}>
                              <img
                                src={product.image}
                                alt={product.name}
                                draggable="false"
                                decoding="async"
                                onError={() => setArtMissing(true)}
                                className="km-arc-img"
                              />
                            </div>
                          </div>
                        </Tilt3DCard>
                      )
                    ) : (
                      <div
                        className="km-arc-frame km-arc-frame--cup"
                        style={{ ['--ar' as string]: cropAspect(product.crop) }}
                      >
                        <Cup3D
                          src={product.image}
                          label={product.name}
                          className="km-arc-cup"
                          crop={product.crop}
                          onInteract={() => setInteracted(true)}
                        />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* CENTER — Big stacked title + inline action buttons */}
            <div className="km-arc-center">
              <div className="km-arc-copy">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`title-${product.id}`}
                    initial={reduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -14 }}
                    transition={{ duration: reduced ? 0.1 : 0.36, ease: EASE }}
                  >
                    <p className="km-arc-rank">{rankLabel}</p>
                    <h3 className="km-arc-title">
                      <span className="km-arc-title__top">{titleTop}</span>
                      {titleBottom && <span className="km-arc-title__bottom">{titleBottom}</span>}
                    </h3>
                    <p className="km-arc-subtitle">{copy.subtitle}</p>
                    {typeof product.price === 'number' && (
                      <p className="mt-2 font-mono text-base font-bold text-paper">
                        {formatRupiah(product.price)}
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="km-arc-actions">
                <button
                  type="button"
                  onClick={() => setDetailOpen(true)}
                  className="km-arc-action-btn"
                >
                  <span className="km-arc-action-icon">
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{t('picker.view')}</span>
                </button>
                <button
                  type="button"
                  onClick={(event) => addItem(product.id, event.currentTarget)}
                  aria-label={
                    language === 'id'
                      ? `Tambah ${product.name} ke keranjang`
                      : `Add ${product.name} to cart`
                  }
                  className="km-arc-action-btn km-arc-action-btn--primary"
                >
                  <span className="km-arc-action-icon">
                    {justAdded ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <span>
                    {justAdded ? (language === 'id' ? 'Ditambah' : 'Added') : t('picker.add')}
                  </span>
                </button>
              </div>
            </div>

            {/* RIGHT — Floating frosted Overview / Flavour card */}
            <Tilt3DCard
              as="aside"
              aria-live="polite"
              maxTilt={6}
              lift={-5}
              scale={1.015}
              glareOpacity={0.28}
              wrapperClassName="km-arc-card-wrap"
              className="km-arc-card relative"
            >
              <div className="km-arc-tabs" role="tablist" aria-label={t('showcase.flavourLabel')}>
                {(
                  [
                    { id: 'overview', label: language === 'id' ? 'Ringkasan' : 'Overview' },
                    { id: 'notes', label: language === 'id' ? 'Rasa & Saji' : 'Notes' },
                  ] as const
                ).map((tab) => {
                  const active = infoTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setInfoTab(tab.id)}
                      className={`km-arc-tab${active ? ' is-active' : ''}`}
                    >
                      {tab.label}
                      {active && (
                        <motion.span
                          layoutId="km-arc-tab-line"
                          transition={reduced ? { duration: 0 } : { duration: 0.26, ease: EASE }}
                          className="km-arc-tab__line"
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {infoTab === 'overview' ? (
                  <motion.div
                    key={`overview-${product.id}`}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: reduced ? 0.1 : 0.26, ease: EASE }}
                    className="km-arc-card__body"
                  >
                    <motion.div
                      className="km-arc-score"
                      animate={{ backgroundColor: `${product.accent}33` }}
                      transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
                    >
                      <span className="km-arc-score__num">
                        {product.intensity}
                        <small>/5</small>
                      </span>
                      <span className="km-arc-score__cap">{t('showcase.intensity')}</span>
                    </motion.div>

                    <div className="km-arc-card__meta">
                      <h4>{copy.origin ?? (isFood ? t('showcase.makanan') : t('showcase.minuman'))}</h4>
                      <p className="km-arc-card__cat">
                        {isFood ? t('showcase.makanan') : t('showcase.minuman')}
                      </p>
                    </div>

                    <p className="km-arc-card__desc">{copy.description}</p>

                    <button
                      type="button"
                      onClick={() => setDetailOpen(true)}
                      className="km-arc-card__cta"
                    >
                      <span>{t('showcase.expand')}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`notes-${product.id}`}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: reduced ? 0.1 : 0.26, ease: EASE }}
                    className="km-arc-card__body"
                  >
                    <span className="km-arc-card__label">{t('showcase.flavourLabel')}</span>
                    <div className="km-arc-notes">
                      {copy.flavourNotes.map((note) => (
                        <span
                          key={note}
                          className="km-arc-note"
                          style={{ borderColor: `${product.accent}66` }}
                        >
                          {note}
                        </span>
                      ))}
                    </div>

                    <span className="km-arc-card__label">{t('showcase.servingLabel')}</span>
                    <p className="km-arc-card__serving">{copy.serving}</p>

                    <p className="km-arc-card__desc">{copy.detail}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Tilt3DCard>
          </div>

          {/* BOTTOM — Horizontal dish selector strip + category filter dock */}
          <div className="km-arc-bottom">
            <div className="km-arc-strip">
              <button
                type="button"
                className="km-arc-nav"
                aria-label={t('showcase.prev')}
                onClick={() => stepFiltered(-1)}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div ref={railRef} className="km-arc-rail no-scrollbar" role="list" aria-label={t('showcase.rail')}>
                {visibleIndices.map((itemIndex) => {
                  const item = menuProducts[itemIndex]
                  const isActive = itemIndex === index
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="listitem"
                      data-menu-idx={itemIndex}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => {
                        goTo(itemIndex)
                        setInteracted(true)
                      }}
                      className={`km-arc-thumb${isActive ? ' is-active' : ''}`}
                    >
                      <span className="km-arc-thumb__circle">
                        <span
                          className="km-arc-thumb__frame"
                          style={{ ['--ar' as string]: cropAspect(item.crop) }}
                        >
                          <span className="km-crop-slot" style={cropStyle(item.crop)}>
                            <img src={item.image} alt="" loading="lazy" decoding="async" draggable="false" />
                          </span>
                        </span>
                      </span>
                      <span className="km-arc-thumb__name">{item.name}</span>
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                className="km-arc-nav"
                aria-label={t('showcase.next')}
                onClick={() => stepFiltered(1)}
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Clean category icon dock matching the video */}
            <div className="km-arc-dock" role="group" aria-label={t('showcase.categoryLabel')}>
              {filterOptions.map((opt) => {
                const Icon = opt.icon
                const active = filter === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onFilterChange(opt.id)}
                    className={`km-arc-dock__btn${active ? ' is-active' : ''}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{opt.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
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
