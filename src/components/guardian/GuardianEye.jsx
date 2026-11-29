import { useEffect, useState, useRef } from 'react'
import EyeRenderer from './EyeRenderer'
import AlertNotification from './AlertNotification'
import EyeController from './EyeController'
import './GuardianEye.css'

/**
 * Composition: Canvas eye + floating alerts + status.
 * Eye rendering is independent of notification React updates (paramsRef).
 */
export default function GuardianEye() {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { threshold: 0.05 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={rootRef}
      className={['guardian-eye', reducedMotion ? 'is-reduced' : ''].join(' ')}
      aria-label="Numa guardian eye monitoring visualization"
    >
      <EyeController enabled={ready} reducedMotion={reducedMotion}>
        {({ toast, paramsRef }) => (
          <div className="guardian-eye-stage">
            <EyeRenderer
              paramsRef={paramsRef}
              reducedMotion={reducedMotion}
              paused={paused}
            />
            <AlertNotification toast={toast} />
          </div>
        )}
      </EyeController>

      <div className="guardian-status">
        <span className="guardian-status-dot" aria-hidden="true" />
        Monitoring Active
      </div>
    </div>
  )
}
