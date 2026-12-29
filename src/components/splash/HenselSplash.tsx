import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { menuProducts } from '../../data/kedaiMamaLia'
import { useLanguage } from '../../i18n/LanguageContext'
import './HenselSplash.css'

const KEY = 'kedaiMamaLiaSplashSeen'
const HOLD_MS = 5600

// Six dishes drift around the badge: 2 accents on top, 2 on the sides, 2 at the base
const FLOAT_ITEMS = ['gado-gado', 'es-teh', 'es-jeruk', 'marmie', 'rujak-cingur', 'marsus']
  .map((id) => menuProducts.find((p) => p.id === id))
  .filter((p): p is (typeof menuProducts)[number] => Boolean(p))

interface HenselSplashProps {
  onFinished?: () => void
}

/**
 * Splash screen rebuilt from the assets in `public/km`:
 * wood backdrop, circular badge logo, floating dish cut-outs, welcome line
 * and progress bar. Shows once per session; click / Esc / Lewati skips it.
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
  const timer = useRef<number | undefined>(undefined)

  const finish = () => {
    if (leaving) return
    try {
      window.sessionStorage.setItem(KEY, '1')
    } catch {
      /* storage might be unavailable */
    }
    setLeaving(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(
      () => {
        setShow(false)
        onFinished?.()
      },
      reduced ? 120 : 360,
    )
  }

  useEffect(() => {
    if (!show) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    timer.current = window.setTimeout(finish, reduced ? 1400 : HOLD_MS)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') finish()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(timer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, reduced])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t('splash.aria')}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: reduced ? 0.1 : 0.6, ease: [0.76, 0, 0.24, 1] }}
          className={`km-splash ${leaving ? 'is-leaving' : ''}`}
          onClick={finish}
        >
          {/* Wood backdrop from the KM kit */}
          <div className="km-splash__bg" aria-hidden="true">
            <img src="/km/public/bg/wood.jpg" alt="" draggable="false" />
          </div>
          <div className="km-splash__veil" aria-hidden="true" />

          {FLOAT_ITEMS.map((item, index) => (
            <span
              key={item.id}
              className="km-splash__float"
              style={{ ['--k' as string]: index }}
              aria-hidden="true"
            >
              <img src={item.image} alt="" draggable="false" />
            </span>
          ))}

          <div className="km-splash__center">
            <img
              className="km-splash__logo"
              src="/brand/logo-kedai-mama-lia.webp"
              alt="Logo Kedai Mama Lia"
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
        </motion.div>
      )}
    </AnimatePresence>
  )
}