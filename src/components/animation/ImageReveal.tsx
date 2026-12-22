import { type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface ImageRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  direction?: 'up' | 'left' | 'right'
}

export function ImageReveal({
  children,
  className = '',
  delay = 0.08,
  duration = 0.85,
  direction = 'up',
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>
  }

  const initialOffset = { x: 0, y: direction === 'up' ? 18 : 12 }

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ ...initialOffset, opacity: 0 }}
      whileInView={{ x: 0, y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="h-full w-full">{children}</div>
    </motion.div>
  )
}
