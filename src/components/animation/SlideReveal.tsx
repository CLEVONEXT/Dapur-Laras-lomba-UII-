import { type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type SlideDirection = 'up' | 'down' | 'left' | 'right'

interface SlideRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  direction?: SlideDirection
  distance?: number
  /** Enables smooth scroll-linked drift as the element moves through the viewport. */
  parallax?: boolean
  once?: boolean
}

const offsetFor = (direction: SlideDirection, distance: number) => {
  switch (direction) {
    case 'left':
      return { x: -distance, y: 0 }
    case 'right':
      return { x: distance, y: 0 }
    case 'down':
      return { x: 0, y: -distance }
    default:
      return { x: 0, y: distance }
  }
}

/**
 * Editorial slide-in used across sections.
 * - Trailing element reveals from one side, gets a gentle scroll-linked parallax.
 * - Soft spring-ish ease, no bounce, fully disabled for reduced-motion users.
 */
export function SlideReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.85,
  direction = 'up',
  distance = 42,
  parallax = true,
  once = true,
}: SlideRevealProps) {
  const reduced = useReducedMotion()
  const from = offsetFor(direction, distance)
  const drift = direction === 'left' || direction === 'right' ? from.x : from.y

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0.12, margin: '0px 0px -60px 0px' }}
      transition={{
        opacity: { duration, delay, ease: [0.22, 1, 0.36, 1] },
        x: { duration: duration + 0.08, delay, ease: [0.22, 1, 0.36, 1] },
        y: { duration: duration + 0.08, delay, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      {parallax ? (
        <motion.div
          initial={{ x: 0, y: drift * 0.32 }}
          whileInView={{ x: 0, y: 0 }}
          viewport={{ once, amount: 0.12, margin: '0px 0px -60px 0px' }}
          transition={{
            y: { duration: duration + 0.25, delay: delay + 0.04, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          {children}
        </motion.div>
      ) : (
        children
      )}
    </motion.div>
  )
}
