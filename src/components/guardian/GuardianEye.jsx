import { useEffect, useState, useRef } from 'react'
import EyeRenderer from './EyeRenderer'
import AlertNotification from './AlertNotification'
import EyeController from './EyeController'
import SensorField from './SensorField'
import PhoneNotify from './PhoneNotify'
import VitalsStrip from './VitalsStrip'
import DemoChips from './DemoChips'
import './GuardianEye.css'

/**
 * Composition: Canvas eye + sensing nodes + floating alerts + demo controls.
 * Eye rendering stays independent of notification React updates (paramsRef).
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
      className={[
        'guardian-eye',
        reducedMotion ? 'is-reduced' : '',
      ].join(' ')}
      aria-label="Numa guardian eye monitoring visualization"
    >
      <EyeController enabled={ready} reducedMotion={reducedMotion}>
        {({
          toast,
          paramsRef,
          status,
          severity,
          pulse,
          phoneNote,
          vitals,
          demoPaused,
          activeScenario,
          triggerScenario,
          resumeAuto,
        }) => (
          <>
            <div
              className={[
                'guardian-eye-stage',
                `severity-${severity}`,
                pulse ? 'has-pulse' : '',
              ].join(' ')}
            >
              <div className="guardian-reaction-ring" aria-hidden="true">
                <span className="guardian-reaction-ring-core" />
                {severity === 'danger' ? (
                  <span className="guardian-reaction-ripple" key={toast?.id || 'ripple'} />
                ) : null}
              </div>

              <SensorField pulse={pulse} reducedMotion={reducedMotion} />

              <div className="guardian-eye-core">
                <EyeRenderer
                  paramsRef={paramsRef}
                  reducedMotion={reducedMotion}
                  paused={paused}
                />
              </div>

              <AlertNotification toast={toast} />
              <PhoneNotify note={phoneNote} active={severity === 'danger'} />
            </div>

            <div
              className={`guardian-status severity-${severity}`}
              role="status"
              aria-live="polite"
            >
              <span className="guardian-status-dot" aria-hidden="true" />
              {status}
            </div>

            <VitalsStrip vitals={vitals} />

            <DemoChips
              onTrigger={triggerScenario}
              onResume={resumeAuto}
              activeScenario={activeScenario}
              demoPaused={demoPaused}
            />
          </>
        )}
      </EyeController>
    </div>
  )
}
