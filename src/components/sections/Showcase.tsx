import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, MapPin, MoveHorizontal, ShoppingBag } from 'lucide-react'
import jars from '../../data/jars.json'
import {
  flavorTags,
  formatRupiah,
  sambalProducts,
  type SambalProduct,
} from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'
import { SlideReveal } from '../animation/SlideReveal'
import './Showcase.css'

type JarKey = keyof typeof jars

const JAR_ORDER: JarKey[] = ['ijo', 'roa', 'andaliman', 'bajak', 'matah']
const PRODUCTS = [...sambalProducts].sort(
  (a, b) => JAR_ORDER.indexOf(a.jarKey) - JAR_ORDER.indexOf(b.jarKey),
)

const QUIET_BG: Record<JarKey, string> = {
  andaliman: '#4a2d21',
  bajak: '#4b211d',
  roa: '#39251e',
  ijo: '#333b2a',
  matah: '#5a3123',
}

const hasWebGL = (() => {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
})()

type MotionState = { pos: number; drag: number; dragVel: number }

function Jar({
  product,
  index,
  motionState,
}: {
  product: SambalProduct
  index: number
  motionState: { current: MotionState }
}) {
  const group = useRef<THREE.Group>(null)
  const texture = useTexture(product.texture)
  const jar = jars[product.jarKey]

  const body = useMemo(
    () =>
      new THREE.LatheGeometry(
        jar.r.map(
          (radius, point) =>
            new THREE.Vector2(radius, -1.4 + (jar.h * point) / (jar.r.length - 1)),
        ),
        48,
      ),
    [jar],
  )

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace
    texture.wrapS = THREE.RepeatWrapping
    texture.anisotropy = 6
    texture.needsUpdate = true
  }, [texture])

  useEffect(() => () => body.dispose(), [body])

  const top = -1.4 + jar.h

  useFrame(({ clock, size }) => {
    const object = group.current
    if (!object) return
    const count = JAR_ORDER.length
    let delta = (((index - motionState.current.pos) % count) + count) % count
    if (delta > count / 2) delta -= count
    const angle = (delta * Math.PI * 2) / count
    const radius = size.width < 620 ? 1.72 : 2.5
    const front = Math.max(0, 1 - Math.abs(delta))
    const scale = (size.width < 620 ? 0.6 : 0.64) + front * 0.16

    object.position.set(
      Math.sin(angle) * radius,
      0,
      (Math.cos(angle) - 1) * radius * 0.9,
    )
    object.scale.setScalar(scale)
    const idle = Math.sin(clock.elapsedTime * 0.42) * 0.1
    // Label faces outward on the carousel; only the jar at the front gets the drag/idle sway.
    object.rotation.y = angle + front * (motionState.current.drag + idle)
  })

  return (
    <group ref={group}>
      <mesh geometry={body}>
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh geometry={body} scale={[1.008, 1, 1.008]}>
        <meshPhysicalMaterial
          color="#120d0b"
          transparent
          blending={THREE.AdditiveBlending}
          opacity={0.35}
          roughness={0.1}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      <mesh position-y={-1.4} rotation-x={Math.PI / 2}>
        <circleGeometry args={[jar.r[0], 32]} />
        <meshStandardMaterial color="#2c180f" />
      </mesh>
      <mesh position-y={top + 0.22}>
        <cylinderGeometry args={[jar.lid, jar.lid, 0.46, 48]} />
        <meshStandardMaterial color="#171311" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position-y={top + 0.455} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[jar.lid * 0.82, jar.lid * 0.86, 48]} />
        <meshStandardMaterial color="#c49a56" metalness={0.7} roughness={0.32} />
      </mesh>
    </group>
  )
}

function Spin({
  motionState,
  target,
  reduced,
}: {
  motionState: { current: MotionState }
  target: { current: number }
  reduced: boolean
}) {
  useFrame((_, delta) => {
    if (document.hidden) return
    const state = motionState.current
    const dt = Math.min(delta, 0.05)
    if (reduced) {
      state.pos = target.current
      state.drag = 0
      return
    }
    // Ease the carousel toward the chosen variant (shortest route is already applied by goTo). Even when the
    // showcase is marked "paused" (modal/search open) the carousel must still settle on the selected variant.
    state.pos += (target.current - state.pos) * Math.min(1, dt * 6.5)
    if (Math.abs(state.dragVel) > 0.0001) {
      state.drag += state.dragVel * dt * 60
      state.dragVel *= Math.pow(0.9, dt * 60)
    }
    state.drag += (0 - state.drag) * Math.min(1, dt * 3.2)
  })
  return null
}

function Rig() {
  useFrame(({ camera, size }) => {
    camera.position.z = size.width < 620 ? 10.4 : size.width < 1024 ? 11.8 : 13.4
    camera.lookAt(0, -0.08, 0)
  })
  return null
}

interface ShowcaseProps {
  onDetail: (product: SambalProduct) => void
  onAddToCart?: (product: SambalProduct) => void
  paused?: boolean
}

export default function Showcase({ onDetail, onAddToCart, paused = false }: ShowcaseProps) {
  const { t, pick, language } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const motionState = useRef<MotionState>({ pos: 0, drag: 0, dragVel: 0 })
  const target = useRef(0)
  const pointerX = useRef<number | null>(null)
  const pointerStartX = useRef(0)
  const pointerStartY = useRef(0)
  const dragging = useRef(false)
  const lastInteraction = useRef(Date.now())
  const visible = useRef(false)
  const reducedRef = useRef(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [active, setActive] = useState(0)

  const product = PRODUCTS[active]

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReducedMotion(media.matches)
      reducedRef.current = media.matches
    }
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const touch = () => {
    lastInteraction.current = Date.now()
  }

  const step = (direction: number) => {
    touch()
    target.current += direction
    setActive(((target.current % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length)
    motionState.current.dragVel = 0
  }

  const goTo = (index: number) => {
    touch()
    const current = ((target.current % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length
    let diff = index - current
    if (diff > PRODUCTS.length / 2) diff -= PRODUCTS.length
    if (diff < -PRODUCTS.length / 2) diff += PRODUCTS.length
    if (diff === 0) return
    target.current += diff
    setActive(index)
    motionState.current.dragVel = 0
  }

  useEffect(() => {
    const element = sectionRef.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting
        touch()
      },
      { threshold: 0.22 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (
        !reducedRef.current &&
        !paused &&
        !document.hidden &&
        visible.current &&
        !dragging.current &&
        Date.now() - lastInteraction.current > 8000
      ) {
        step(1)
      }
    }, 1000)
    return () => window.clearInterval(timer)
  }, [paused])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!visible.current || paused) return
      const targetElement = event.target
      if (
        targetElement instanceof HTMLElement &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(targetElement.tagName)
      ) {
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        step(-1)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        step(1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [paused])

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointerX.current = event.clientX
    pointerStartX.current = event.clientX
    pointerStartY.current = event.clientY
    dragging.current = false
    touch()
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerX.current === null) return
    const dx = event.clientX - pointerX.current
    const dy = event.clientY - pointerStartY.current
    if (!dragging.current) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        pointerX.current = null
        return
      }
      if (Math.abs(event.clientX - pointerStartX.current) > 6) {
        dragging.current = true
        event.currentTarget.setPointerCapture(event.pointerId)
      } else {
        return
      }
    }
    const delta = -dx * 0.006
    motionState.current.drag += delta
    motionState.current.dragVel = delta
    pointerX.current = event.clientX
  }

  const onPointerUp = () => {
    if (dragging.current) {
      const pulled = -motionState.current.drag
      if (pulled > 0.35) step(1)
      else if (pulled < -0.35) step(-1)
      else motionState.current.dragVel = 0
    }
    pointerX.current = null
    dragging.current = false
    touch()
  }

  return (
    <section
      ref={sectionRef}
      id="pengalaman"
      className="section-padding relative overflow-hidden bg-charcoal text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-chili/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 bottom-0 h-[24rem] w-[24rem] rounded-full bg-terracotta/15 blur-[120px]"
      />

      <div className="site-container relative z-10">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <SlideReveal direction="left" distance={46} parallax={false}>
            <p className="eyebrow !text-gold">{t('experience.eyebrow')}</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(3rem,6.5vw,6.1rem)] leading-[0.93] tracking-[-0.045em] text-paper">
              {t('experience.title')}{' '}
              <em className="text-[#e2b578]">{t('experience.titleAccent')}</em>
            </h2>
          </SlideReveal>
          <SlideReveal direction="right" distance={38} delay={0.08} className="lg:justify-self-end">
            <p className="max-w-md text-sm leading-7 text-paper/66">
              {t('experience.description')}
            </p>
          </SlideReveal>
        </div>

        <SlideReveal direction="up" distance={52} parallax={false}>
          <div className="grid overflow-hidden rounded-[1.5rem] border border-white/12 bg-white/[0.035] sm:rounded-[2rem] lg:grid-cols-[1.5fr_0.8fr] lg:items-stretch">
          <div
            className="show-stage relative h-[31rem] min-h-0 sm:h-[38rem] lg:h-auto lg:min-h-[37rem]"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={onPointerUp}
            aria-label={t('experience.drag')}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={product.id}
                className="show-backdrop"
                style={{
                  backgroundImage: `url(/3d/bg-${product.jarKey}.webp)`,
                  backgroundColor: QUIET_BG[product.jarKey],
                }}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 0.22, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>

            {hasWebGL && !reducedMotion ? (
              <div className="show-canvas-layer">
                <Canvas
                  dpr={[1, 1.5]}
                  camera={{ fov: 32, position: [0, 1, 8] }}
                  gl={{ antialias: true, powerPreference: 'high-performance' }}
                  frameloop="always"
                >
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[3, 5, 4]} intensity={1.5} />
                  <Environment resolution={96}>
                    <Lightformer position={[-4, 1, 3]} scale={[2, 6, 1]} intensity={2} />
                    <Lightformer position={[4, 2, 2]} scale={[1, 5, 1]} intensity={2.6} />
                    <Lightformer position={[0, 5, 0]} scale={6} rotation-x={Math.PI / 2} />
                  </Environment>
                  <Rig />
                  {PRODUCTS.map((item, index) => (
                    <Suspense key={item.id} fallback={null}>
                      <Jar product={item} index={index} motionState={motionState} />
                    </Suspense>
                  ))}
                  <ContactShadows
                    position-y={-1.44}
                    opacity={0.42}
                    scale={12}
                    blur={2.4}
                    far={3}
                    resolution={128}
                  />
                  <Spin motionState={motionState} target={target} reduced={reducedMotion} />
                </Canvas>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.img
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="show-fallback-image"
                  src={product.image}
                  alt={`${pick(product.name)} — ${pick(product.origin)}`}
                />
              </AnimatePresence>
            )}

            <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-4 sm:inset-x-7 sm:top-6">
              <span className="glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.15em] text-paper/90 backdrop-blur-xl">
                <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                {t('experience.drag')}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 sm:px-7 sm:pb-7">
              <span className="mb-4 block font-mono text-[9px] uppercase tracking-[0.15em] text-paper/55">
                {t('experience.3dHint')}
              </span>
              <div className="flex items-end justify-between gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="show-slide"
                  >
                    <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.17em] text-[#efc792]">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {pick(product.origin)} · {pick(product.island)}
                    </p>
                    <h3>{pick(product.name)}</h3>
                  </motion.div>
                </AnimatePresence>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="show-control"
                    aria-label={t('experience.previous')}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="show-control"
                    aria-label={t('experience.next')}
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label={t('experience.select')}
                  className="flex flex-wrap items-center gap-2 rounded-full border border-white/12 bg-black/25 px-3 py-2 backdrop-blur-md"
                >
                  {PRODUCTS.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={index === active}
                      aria-label={pick(item.name)}
                      className="show-dot"
                      onClick={() => goTo(index)}
                    />
                  ))}
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/55">
                  {t('experience.manual')}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 border-t border-white/10 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-gold">
                    {t('collection.originLabel')} · {pick(product.origin)}
                  </p>
                  <h3 className="mt-4 font-display text-4xl leading-[0.96] tracking-[-0.025em] sm:text-5xl">
                    {pick(product.name)}
                  </h3>
                  <p className="mt-3 font-display text-xl italic text-[#e2b578]">
                    {pick(product.subtitle)}
                  </p>
                  <p className="mt-5 text-sm leading-7 text-paper/68">
                    {pick(product.description)}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="space-y-5">
              <div className="grid gap-3 border-y border-white/10 py-5 text-xs sm:grid-cols-2">
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-paper/45">
                    {t('experience.recipe')}
                  </span>
                  <span className="mt-1 block font-medium text-paper/85">
                    {product.flavorProfile
                      .map((flavor) => {
                        const match = flavorTags.find((entry) => entry.id === flavor)
                        return match ? (language === 'id' ? match.label : match.labelEn) : flavor
                      })
                      .join(' · ')}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-paper/45">
                    {t('experience.packaging')}
                  </span>
                  <span className="mt-1 block font-medium text-paper/85">{product.weight}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onDetail(product)}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-paper px-5 text-xs font-bold text-charcoal hover:bg-[#efdcc3]"
                >
                  {t('experience.detail')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {onAddToCart && (
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    aria-label={`${t('collection.add')} ${pick(product.name)}`}
                    className="inline-grid h-12 w-full shrink-0 place-items-center rounded-full border border-white/20 p-0 text-paper hover:bg-white/10 sm:w-12"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-paper/42">
                {t('collection.from')} ·{' '}
                {product.price !== null
                  ? formatRupiah(product.price)
                  : t('product.priceOnRequest')}
              </p>
            </div>
          </div>
        </div>
        </SlideReveal>
      </div>
    </section>
  )
}
