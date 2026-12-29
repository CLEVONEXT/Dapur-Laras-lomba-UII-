import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { menuProducts } from '../../data/kedaiMamaLia'
import { useLanguage } from '../../i18n/LanguageContext'
import './HenselSplash.css'

const KEY = 'kedaiMamaLiaSplashSeen'
const HOLD_MS = 5400
const LIFT_MS = 1050

// Six dishes drift around the badge: 2 accents on top, 2 on the sides, 2 at the base.
// Uses the tightly-cropped webp cut-outs from `public/km/public/menu` so every item
// displays larger, cleaner, and faster with no wasted transparent margins.
const FLOAT_ITEMS = ['gado-gado', 'es-teh', 'es-jeruk', 'marmie', 'rujak-cingur', 'marsus']
  .map((id) => menuProducts.find((p) => p.id === id))
  .filter((p): p is (typeof menuProducts)[number] => Boolean(p))
  .map((product) => ({
    ...product,
    splashImage: `/km/public/menu/${product.id}.webp`,
  }))

interface HenselSplashProps {
  onFinished?: () => void
}

/**
 * Splash screen rebuilt from the assets in `public/km`:
 * wood backdrop, circular badge logo, gently swaying dish cut-outs, welcome line,
 * progress bar, and a solid garage-door upward lift reveal.
 * Shows once per session; click / Esc / Lewati triggers the lift early.
 */
export default function HenselSplash({ onFinished }: HenselSplashProps) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return !window.sessionStorage.getItem(KEY)
    } catch {
      return true
    }
  })
  const [leaving, setLeaving] = useState(false)
  const holdTimer = useRef<number | undefined>(undefined)
  const exitTimer = useRef<number | undefined>(undefined)
  const leavingRef = useRef(false)

  const finish = () => {
    if (leavingRef.current) return
    leavingRef.current = true
    try {
      window.sessionStorage.setItem(KEY, '1')
    } catch {
      /* storage might be unavailable */
    }
    window.clearTimeout(holdTimer.current)
    setLeaving(true)
    exitTimer.current = window.setTimeout(
      () => {
        setShow(false)
        onFinished?.()
      },
      reduced ? 160 : LIFT_MS + 80,
    )
  }

  useEffect(() => {
    if (!show) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    holdTimer.current = window.setTimeout(finish, reduced ? 1400 : HOLD_MS)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') finish()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(holdTimer.current)
      window.clearTimeout(exitTimer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, reduced])

  if (!show) return null

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t('splash.aria')}
      initial={{ y: '0%' }}
      animate={{ y: leaving ? '-108%' : '0%' }}
      transition={
        reduced
          ? { duration: 0.14, ease: 'easeOut' }
          : { duration: LIFT_MS / 1000, ease: [0.76, 0, 0.24, 1] }
      }
      className={`km-splash ${leaving ? 'is-leaving' : ''}`}
      onClick={finish}
    >
      {/* Wood backdrop from the KM kit */}
      <div className="km-splash__bg" aria-hidden="true">
        <img src="/km/public/bg/wood.jpg" alt="" draggable="false" />
      </div>
      <div className="km-splash__veil" aria-hidden="true" />
      <div className="km-splash__slats" aria-hidden="true" />

      {FLOAT_ITEMS.map((item, index) => (
        <span
          key={item.id}
          className={`km-splash__float km-splash__float--${item.category}`}
          style={{ ['--k' as string]: index }}
          aria-hidden="true"
        >
          <img
            src={item.splashImage}
            alt=""
            draggable="false"
            loading="eager"
            decoding="async"
          />
        </span>
      ))}

      <div className="km-splash__center">
        <img
          className="km-splash__logo"
          src="/brand/logo-kedai-mama-lia.webp"
          alt="Logo Kedai Mama Liya"
          draggable="false"
        />
        <p className="km-splash__welcome">
          {t('splash.welcome')}
          <small>{t('splash.tagline')}</small>
        </p>
        <span className="km-splash__bar" aria-hidden="true">
          <i />
        </span>
      </div>

      <button
        type="button"
        className="km-splash__skip"
        onClick={(event) => {
          event.stopPropagation()
          finish()
        }}
      >
        {t('splash.skip')}
      </button>

      {/* Bottom shutter lip gives the lifting panel a physical garage-door edge */}
      <div className="km-splash__lip" aria-hidden="true">
        <span className="km-splash__handle" />
      </div>
    </motion.div>
  )
}