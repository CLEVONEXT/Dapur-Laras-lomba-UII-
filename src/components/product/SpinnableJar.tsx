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
import { RotateCw } from 'lucide-react'
import jars from '../../data/jars.json'
import type { SambalProduct } from '../../data/sambal'
import { useLanguage } from '../../i18n/LanguageContext'

type JarKey = keyof typeof jars

const hasWebGL = (() => {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
})()

function JarMesh({
  product,
  angle,
  reduced,
}: {
  product: SambalProduct
  angle: { current: number }
  reduced: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const texture = useTexture(product.texture)
  const jar = jars[product.jarKey as JarKey]

  const body = useMemo(
    () =>
      new THREE.LatheGeometry(
        jar.r.map(
          (radius, point) =>
            new THREE.Vector2(radius, -1.4 + (jar.h * point) / (jar.r.length - 1)),
        ),
        56,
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
  const base = useRef(angle.current)

  // Reset orientation when the user switches product inside the modal.
  useEffect(() => {
    base.current = angle.current
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id])

  useFrame(({ clock }) => {
    const object = group.current
    if (!object) return
    const idle = reduced ? 0 : Math.sin(clock.elapsedTime * 0.5) * 0.18
    object.rotation.y = angle.current + idle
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

function Rig() {
  useFrame(({ camera }) => {
    camera.position.z = 7.4
    camera.lookAt(0, 0.05, 0)
  })
  return null
}

interface SpinnableJarProps {
  product: SambalProduct
  /** True while the modal is open — pauses rendering when hidden. */
  active?: boolean
}

/**
 * Interactive, drag-to-rotate 3D jar for the product detail panel.
 * Falls back to the transparent cutout image when WebGL / motion is unavailable.
 */
export function SpinnableJar({ product, active = true }: SpinnableJarProps) {
  const { t } = useLanguage()
  const [reduced, setReduced] = useState(false)
  const angle = useRef(0)
  const pointerX = useRef<number | null>(null)
  const pointerY = useRef(0)
  const dragging = useRef(false)
  const [hint, setHint] = useState(true)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointerX.current = event.clientX
    pointerY.current = event.clientY
    dragging.current = false
    setHint(false)
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerX.current === null) return
    const dx = event.clientX - pointerX.current
    if (!dragging.current) {
      if (Math.abs(dx) < 4) return
      dragging.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    angle.current += dx * 0.012
    pointerX.current = event.clientX
  }

  const onPointerUp = () => {
    pointerX.current = null
    dragging.current = false
  }

  if (!hasWebGL || reduced) {
    return (
      <div className="jar-stage min-h-[380px] w-full p-8 sm:min-h-[520px]">
        <img
          src={product.jarImage}
          alt={`${t('product.imageAlt')} ${product.name.id}`}
          className="jar-image h-full w-full"
        />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={`${t('experience.drag')}: ${product.name.id}`}
      className="jar-stage relative min-h-[380px] w-full cursor-grab touch-pan-y select-none overflow-hidden p-2 active:cursor-grabbing sm:min-h-[520px]"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <div className="absolute inset-0">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ fov: 32, position: [0, 0.2, 7.4] }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
          frameloop={active ? 'always' : 'demand'}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[3, 5, 4]} intensity={1.5} />
          <Environment resolution={96}>
            <Lightformer position={[-4, 1, 3]} scale={[2, 6, 1]} intensity={2} />
            <Lightformer position={[4, 2, 2]} scale={[1, 5, 1]} intensity={2.6} />
            <Lightformer position={[0, 5, 0]} scale={6} rotation-x={Math.PI / 2} />
          </Environment>
          <Rig />
          <Suspense fallback={null}>
            <JarMesh product={product} angle={angle} reduced={reduced} />
          </Suspense>
          <ContactShadows
            position-y={-1.42}
            opacity={0.4}
            scale={8}
            blur={2.4}
            far={3}
            resolution={128}
          />
        </Canvas>
      </div>

      <span className="glass-dark pointer-events-none absolute bottom-4 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-paper/90">
        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
        {hint ? t('experience.drag') : t('experience.manual')}
      </span>
    </div>
  )
}
