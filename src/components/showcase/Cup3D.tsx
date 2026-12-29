import { useEffect, useRef } from 'react'

interface Cup3DProps {
  src: string
  label: string
  /** Called when the user grabs the cup horizontally (pauses showcase rotation) */
  onInteract?: () => void
  className?: string
  /** Optional visible crop (fractions of the asset) so the canvas only contains the cup */
  crop?: { x: number; y: number; w: number; h: number }
}

/**
 * Pseudo-3D cup: the transparent drink PNG is wrapped around a cylinder
 * row-by-row on a canvas. Dragging horizontally spins the cup, and when idle
 * it sways gently. On prefers-reduced-motion the cup stays still.
 */
export default function Cup3D({ src, label, onInteract, className, crop }: Cup3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stateRef = useRef({ angle: 0, dragging: false, pointerX: 0, lastX: 0, velocity: 0, settledAt: 0 })
  const reducedRef = useRef(false)

  useEffect(() => {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d', { willReadFrequently: true })
    if (!context) return

    let dead = false
    let frame = 0
    let lastDrawn = Number.NaN
    let inView = true
    let drawFn: ((angle: number) => void) | null = null

    const stopLoop = () => {
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }

    const startLoop = () => {
      if (dead || frame || !drawFn) return
      const loop = (time: number) => {
        if (dead) return
        const state = stateRef.current
        const isIdleReduced = reducedRef.current && !state.dragging && Math.abs(state.velocity) <= 0.001
        if (!state.dragging && !reducedRef.current) {
          // Gentle idle sway while nobody is holding the cup
          const idle = Math.sin(time / 1400) * 0.45
          const damped = Math.abs(state.velocity) > 0.001
          if (damped) {
            state.velocity *= 0.94
            state.angle += state.velocity
            state.settledAt = time
          } else {
            state.angle += (idle - state.angle) * 0.03
          }
        }
        if (Number.isNaN(lastDrawn) || Math.abs(state.angle - lastDrawn) > 0.004) {
          drawFn?.(state.angle)
          lastDrawn = state.angle
        }
        if (!inView || isIdleReduced) {
          frame = 0
          return
        }
        frame = requestAnimationFrame(loop)
      }
      frame = requestAnimationFrame(loop)
    }

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true
              if (inView) startLoop()
              else stopLoop()
            },
            { rootMargin: '120px 0px' },
          )
        : null
    observer?.observe(canvas)

    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.src = src

    image.onload = () => {
      if (dead) return
      // Downscale for crisp rendering and fast per-frame pixel mapping.
      // When a crop is supplied the canvas takes the crop's aspect ratio so
      // the cup is neither stretched nor cut off.
      const sourceW = crop ? crop.w * image.width : image.width
      const sourceH = crop ? crop.h * image.height : image.height
      const targetHeight = Math.min(620, sourceH)
      const targetWidth = Math.max(1, Math.round((sourceW * targetHeight) / sourceH))
      canvas.width = targetWidth
      canvas.height = targetHeight

      const ctx = canvas.getContext('2d', { willReadFrequently: true })!
      ctx.clearRect(0, 0, targetWidth, targetHeight)
      if (crop) {
        ctx.drawImage(
          image,
          crop.x * image.width,
          crop.y * image.height,
          crop.w * image.width,
          crop.h * image.height,
          0,
          0,
          targetWidth,
          targetHeight,
        )
      } else {
        ctx.drawImage(image, 0, 0, targetWidth, targetHeight)
      }

      const source = ctx.getImageData(0, 0, targetWidth, targetHeight)
      const output = ctx.createImageData(targetWidth, targetHeight)
      const from = source.data
      const to = output.data
      const rows: Array<[number, number]> = []

      for (let y = 0; y < targetHeight; y += 1) {
        let left = 0
        let right = targetWidth - 1
        while (left < targetWidth && from[(y * targetWidth + left) * 4 + 3] < 128) left += 1
        while (right > left && from[(y * targetWidth + right) * 4 + 3] < 128) right -= 1
        rows.push([(left + right) / 2, Math.max(0, (right - left) / 2)])
      }

      drawFn = (angle: number) => {
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)
        const shine = Math.sin(angle * 0.5) * 0.25

        for (let y = 0; y < targetHeight; y += 1) {
          const [mid, radius] = rows[y]
          for (let x = 0; x < targetWidth; x += 1) {
            const index = (y * targetWidth + x) * 4
            const normal = radius ? Math.max(-1, Math.min(1, (x - mid) / radius)) : 0
            const depth = Math.sqrt(1 - normal * normal)
            const sampleX = Math.round(mid + radius * (normal * cos + depth * sin))
            const sampleIndex = (y * targetWidth + Math.max(0, Math.min(targetWidth - 1, sampleX))) * 4
            const sourcePixel = from[sampleIndex + 3] > 127 ? sampleIndex : index
            const light = 0.74 + 0.26 * depth
            const gleam = Math.max(0, 1 - Math.abs(normal + 0.55 - shine) * 9) * 55
            to[index] = from[sourcePixel] * light + gleam
            to[index + 1] = from[sourcePixel + 1] * light + gleam
            to[index + 2] = from[sourcePixel + 2] * light + gleam
            to[index + 3] = from[index + 3]
          }
        }
        ctx.putImageData(output, 0, 0)
      }

      // Always draw initial frame immediately so the cup is visible even before scrolling
      drawFn(stateRef.current.angle)
      lastDrawn = stateRef.current.angle
      if (inView && !reducedRef.current) startLoop()
    }

    const onWake = () => startLoop()
    canvas.addEventListener('pointerdown', onWake)

    return () => {
      dead = true
      stopLoop()
      observer?.disconnect()
      canvas.removeEventListener('pointerdown', onWake)
    }
  }, [src, crop?.x, crop?.y, crop?.w, crop?.h])

  const endDrag = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const state = stateRef.current
    if (!state.dragging) return
    state.dragging = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      className={className}
      onPointerDown={(event) => {
        const state = stateRef.current
        // Stop the parent swipe/drag from also moving the showcase
        event.stopPropagation()
        onInteract?.()
        state.dragging = true
        state.pointerX = event.clientX
        state.lastX = event.clientX
        state.velocity = 0
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => {
        const state = stateRef.current
        if (!state.dragging) return
        event.stopPropagation()
        const delta = event.clientX - state.pointerX
        state.angle += delta * 0.012
        state.velocity = delta * 0.012
        state.lastX = event.clientX
        state.pointerX = event.clientX
      }}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClick={(event) => event.stopPropagation()}
    />
  )
}