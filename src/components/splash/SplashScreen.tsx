import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import './splash.css'

const KEY = 'dapurLarasIntroSeen'
const DESKTOP_VIDEO = '/videos/dapur-laras-splash-desktop.mp4'
const MOBILE_VIDEO = '/videos/dapur-laras-splash-mobile.mp4'

interface SplashScreenProps {
  onFinished?: () => void
}

export default function SplashScreen({ onFinished }: SplashScreenProps) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const [show, setShow] = useState(() => !sessionStorage.getItem(KEY))
  const [videoReady, setVideoReady] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [videoSource, setVideoSource] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
      ? MOBILE_VIDEO
      : DESKTOP_VIDEO,
  )
  const videoRef = useRef<HTMLVideoElement>(null)

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* storage might be blocked */
    }
    setShow(false)
  }, [])

  useEffect(() => {
    if (!show) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') finish()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [show, finish])

  useEffect(() => {
    if (!show || videoFailed) return
    const video = videoRef.current
    if (!video) return

    video.muted = true
    setVideoSource(
      window.matchMedia('(max-width: 767px)').matches ? MOBILE_VIDEO : DESKTOP_VIDEO,
    )
    video.load()
    video.play().catch(() => undefined)

    const onLoaded = () => {
      setVideoReady(true)
      setVideoFailed(false)
      video.play().catch(() => undefined)
    }
    const onFailure = () => {
      setVideoReady(false)
      setVideoFailed(true)
    }
    video.addEventListener('loadeddata', onLoaded)
    video.addEventListener('error', onFailure)

    const loadTimer = window.setTimeout(() => {
      if (video.readyState < 2 && !video.error) setVideoFailed(true)
    }, 7000)

    return () => {
      video.removeEventListener('loadeddata', onLoaded)
      video.removeEventListener('error', onFailure)
      window.clearTimeout(loadTimer)
    }
  }, [show, videoSource, videoFailed])

  return (
    <AnimatePresence onExitComplete={onFinished}>
      {show && (
        <motion.div
          key="dapur-splash"
          role="dialog"
          aria-label={t('splash.enter')}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: reduced ? 0.1 : 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="dapur-splash fixed inset-0 z-[100] overflow-hidden bg-[#130b09] text-paper"
        >
          {!videoFailed && (
            <motion.div
              initial={{ scale: 1.04 }}
              animate={{ scale: 1 }}
              transition={{ duration: reduced ? 0.1 : 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: videoReady ? 1 : 0 }}
                transition={{ duration: reduced ? 0.1 : 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  poster="/images/story-nusantara.jpg"
                  onEnded={finish}
                  src={videoSource}
                  className="h-full w-full object-cover"
                  aria-label={t('splash.loading')}
                />
              </motion.div>
            </motion.div>
          )}
          {(!videoReady || videoFailed) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduced ? 0.1 : 0.6 }}
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <img
                src="/images/story-nusantara.jpg"
                alt=""
                className="h-full w-full scale-[1.03] object-cover opacity-55"
              />
            </motion.div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/35 via-transparent to-charcoal/80" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_12%,rgba(19,11,9,.38)_100%)]" />

          <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-5 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur-xl">
                <img src="/logo.webp" alt="" className="h-7 w-7 object-contain" />
              </div>
              <div>
                <p className="font-display text-xl leading-none">Dapur Laras</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/70">
                  {t('brand.tagline')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={finish}
              className="inline-flex min-h-10 items-center gap-3 rounded-full border border-white/25 bg-black/25 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-paper backdrop-blur-xl hover:bg-white/15"
            >
              {t('splash.skip')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </header>

          <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0.1 : 0.8, delay: reduced ? 0 : 0.3 }}
              className="max-w-2xl text-center"
            >
              <img
                src="/logo.webp"
                alt=""
                className="mx-auto mb-5 h-16 w-16 object-contain sm:mb-6 sm:h-20 sm:w-20"
              />
              <p className="font-display text-[clamp(3rem,7vw,6.2rem)] leading-[0.92] tracking-[-0.04em]">
                Pedas yang <em className="text-[#f0c28a]">bercerita.</em>
              </p>
              {videoFailed && (
                <>
                  <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-paper/76">
                    {t('splash.fallback')}
                  </p>
                  <button
                    type="button"
                    onClick={finish}
                    className="brand-button pointer-events-auto relative z-20 mt-6"
                  >
                    {t('splash.enter')}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
