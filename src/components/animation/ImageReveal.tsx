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

  const clipInitial =
    direction === 'left'
      ? 'inset(0 100% 0 0)'
      : direction === 'right'
        ? 'inset(0 0 0 100%)'
        : 'inset(8% 0 0 0)'

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: clipInitial, opacity: 0.25 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: duration + 0.15,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
