import { type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  yOffset?: number
  direction?: 'up' | 'left' | 'right' | 'none'
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  yOffset = 24,
  direction = 'up',
}: RevealProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  const initialOffset =
    direction === 'up'
      ? { y: yOffset, x: 0 }
      : direction === 'left'
        ? { x: -28, y: 0 }
        : direction === 'right'
          ? { x: 28, y: 0 }
          : { x: 0, y: 0 }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
