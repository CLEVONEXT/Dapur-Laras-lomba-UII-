import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { brandConfig } from '../../data/sambal'

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const prefersReduced = useReducedMotion()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const duration = prefersReduced ? 450 : 2500
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, duration)

    return () => window.clearTimeout(timer)
  }, [prefersReduced])

  const handleDismiss = () => {
    setVisible(false)
  }

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="splash-heritage"
          role="dialog"
          aria-modal="true"
          aria-label="Pembukaan Dapur Laras"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal text-ivory px-6 overflow-hidden"
        >
          {/* Warm atmospheric radial glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(127, 32, 32, 0.22) 0%, rgba(255, 255, 255, 0.1) 38%, rgba(28, 28, 28, 0) 70%)',
            }}
          />

          {/* Subtle Nusantara dot texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center max-w-lg">
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <BrandMark className="w-16 h-16" variant="light" />
            </motion.div>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 text-[11px] font-medium uppercase tracking-[0.32em] text-ivory/75"
            >
              A Taste of Nusantara
            </motion.p>

            <motion.h1
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-ivory mb-4"
            >
              {brandConfig.name}
            </motion.h1>

            <motion.div
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 h-px w-16 bg-ivory/60"
            />

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-base italic text-ivory/90 sm:text-lg"
            >
              “{brandConfig.tagline}”
            </motion.p>
          </div>

          {/* Accessible Skip Button */}
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute bottom-8 right-6 inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-3 py-2 text-xs uppercase tracking-[0.2em] text-ivory/75 transition-colors hover:border-ivory/60 hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory sm:bottom-10 sm:right-10"
          >
            Lewati
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
