import { useEffect, useRef } from 'react'
import { createEyeState, drawEye, maybeScheduleBlink } from './eyeDraw'
import './EyeRenderer.css'

/**
 * Canvas eye. Reads live gaze/expression from paramsRef each frame.
 * Independent of React notification re-renders.
 */
export default function EyeRenderer({
  paramsRef,
  reducedMotion = false,
  paused = false,
}) {
  const canvasRef = useRef(null)
  const stateRef = useRef(null)
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const g = canvas.getContext('2d', { alpha: true })
    if (!g) return undefined

    stateRef.current = createEyeState()

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      sizeRef.current = { width: r.width, height: r.height, dpr }
      canvas.width = Math.round(r.width * dpr)
      canvas.height = Math.round(r.height * dpr)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    if (reducedMotion) {
      const params = paramsRef?.current || {
        gx: 0,
        gy: 0,
        openBias: 1,
        browRaise: 0,
        dilate: 1,
      }
      const st = stateRef.current
      st.gx = params.gx
      st.gy = params.gy
      st.openBias = params.openBias
      st.browRaise = params.browRaise
      st.dilate = params.dilate
      drawEye(g, sizeRef.current, st, 0, 1 / 60, params)
      return () => ro.disconnect()
    }

    let raf = 0
    let last = 0
    let cancelled = false

    const frame = (now) => {
      if (cancelled) return
      raf = requestAnimationFrame(frame)
      if (paused) return

      const t = now / 1000
      const dt = last ? Math.min(0.05, t - last) : 1 / 60
      last = t

      const st = stateRef.current
      const params = paramsRef?.current || {
        gx: 0,
        gy: 0,
        openBias: 1,
        browRaise: 0,
        dilate: 1,
      }

      maybeScheduleBlink(st, t)
      drawEye(g, sizeRef.current, st, t, dt, params)

      if (params.forceBlink) params.forceBlink = false
    }

    raf = requestAnimationFrame(frame)

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [paramsRef, reducedMotion, paused])

  return (
    <div className="eye-renderer" aria-hidden="true">
      <canvas ref={canvasRef} className="eye-renderer-canvas" />
    </div>
  )
}
