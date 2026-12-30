import { useCallback, useState, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

interface Tilt3DCardProps {
  children: ReactNode
  className?: string
  /** Optional class on the outer perspective wrapper (for CSS Grid placement) */
  wrapperClassName?: string
  /** Semantic HTML tag */
  as?: 'div' | 'article' | 'aside'
  /** Max tilt angle in degrees (default 9) */
  maxTilt?: number
  /** Hover vertical lift in px (default -5) */
  lift?: number
  /** Subtle hover scale (default 1.025) */
  scale?: number
  /** Opacity of the cursor-following warm light sheen (0 disables) */
  glareOpacity?: number
  /** Optional aria-live for dynamic cards */
  'aria-live'?: 'polite' | 'assertive' | 'off'
}

const SPRING_CONFIG = { stiffness: 260, damping: 22, mass: 0.55 }

/**
 * Interactive cursor-tracking 3D tilt card with spring physics and a soft
 * warm light sheen. Falls back gracefully for reduced-motion and touch users.
 */
export function Tilt3DCard({
  children,
  className = '',
  wrapperClassName = '',
  as = 'div',
  maxTilt = 9,
  lift = -5,
  scale = 1.025,
  glareOpacity = 0.22,
  'aria-live': ariaLive,
}: Tilt3DCardProps) {
  const reduced = Boolean(useReducedMotion())
  const [hovered, setHovered] = useState(false)
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 })

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, SPRING_CONFIG)
  const rotateY = useSpring(rawRotateY, SPRING_CONFIG)

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (reduced || event.pointerType === 'touch') return
      const rect = event.currentTarget.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return

      const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
      const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))

      // Tilt toward the pointer for a natural physical card feel
      rawRotateY.set((px - 0.5) * 2 * maxTilt)
      rawRotateX.set((0.5 - py) * 2 * maxTilt)
      setGlarePos({ x: px * 100, y: py * 100 })
      if (!hovered) setHovered(true)
    },
    [reduced, maxTilt, rawRotateX, rawRotateY, hovered],
  )

  const handlePointerLeave = useCallback(() => {
    rawRotateX.set(0)
    rawRotateY.set(0)
    setHovered(false)
  }, [rawRotateX, rawRotateY])

  const MotionTag =
    as === 'article' ? motion.article : as === 'aside' ? motion.aside : motion.div

  return (
    <div style={{ perspective: '950px' }} className={`h-full w-full ${wrapperClassName}`.trim()}>
      <MotionTag
        aria-live={ariaLive}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          reduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                willChange: hovered ? 'transform' : 'auto',
              }
        }
        animate={
          reduced
            ? undefined
            : {
                y: hovered ? lift : 0,
                scale: hovered ? scale : 1,
              }
        }
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className={`${className} ${hovered ? 'is-3d-hover' : ''}`}
      >
        {children}

        {/* Soft cursor-following specular sheen */}
        {!reduced && glareOpacity > 0 && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[8%] z-20 rounded-2xl transition-opacity duration-300"
            style={{
              opacity: hovered ? glareOpacity : 0,
              background: `radial-gradient(240px circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 244, 214, 0.95), rgba(255, 232, 180, 0.25) 45%, transparent 72%)`,
              mixBlendMode: 'soft-light',
            }}
          />
        )}
      </MotionTag>
    </div>
  )
}
