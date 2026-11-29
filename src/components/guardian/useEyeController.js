import { useEffect, useRef, useState } from 'react'
import { INSIGHTS, SLOTS, modeForLevel, pickNext } from './insights'
import { expressionForMode } from './EyeExpressionController'

const ENTER_MS = 1100
const VISIBLE_MS = 4200
const EXIT_MS = 900
const GAP_MS = 1100

const IDLE_LOOKS = [
  { gx: 0, gy: 0 },
  { gx: 0.12, gy: 0.06 },
  { gx: -0.1, gy: -0.04 },
  { gx: 0.08, gy: -0.06 },
  { gx: -0.14, gy: 0.05 },
]

/**
 * Alert-driven eye state machine.
 * Does NOT track the mouse — gaze targets notifications.
 */
export function useEyeController({ enabled = true, reducedMotion = false } = {}) {
  const [mode, setMode] = useState('idle')
  const [toast, setToast] = useState(null)
  const paramsRef = useRef({
    gx: 0,
    gy: 0,
    openBias: 1,
    browRaise: 0,
    dilate: 1,
    forceBlink: false,
  })

  const insightRef = useRef(0)
  const slotRef = useRef(0)
  const idleLookRef = useRef(0)
  const timersRef = useRef([])
  const modeRef = useRef('idle')

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    timersRef.current.forEach((id) => {
      clearTimeout(id)
      clearInterval(id)
    })
    timersRef.current = []

    if (!enabled) return undefined

    const schedule = (fn, ms) => {
      const id = setTimeout(fn, ms)
      timersRef.current.push(id)
      return id
    }

    const applyParams = (partial) => {
      paramsRef.current = { ...paramsRef.current, forceBlink: false, ...partial }
    }

    const applyExpression = (nextMode) => {
      const expr = expressionForMode(nextMode)
      applyParams({
        openBias: expr.openBias,
        browRaise: expr.browRaise,
        dilate: expr.dilate,
      })
    }

    if (reducedMotion) {
      const slot = SLOTS[2]
      const insight = INSIGHTS[0]
      const nextMode = modeForLevel(insight.level)
      const frame = requestAnimationFrame(() => {
        setToast({ id: 'static', insight, slot: slot.id, phase: 'shown' })
        setMode(nextMode)
        applyParams({ gx: slot.gx, gy: slot.gy, ...expressionForMode(nextMode) })
      })
      return () => cancelAnimationFrame(frame)
    }

    let cancelled = false

    const returnToIdle = () => {
      setMode('idle')
      applyParams({ gx: 0, gy: 0, ...expressionForMode('idle') })
    }

    const wanderIdle = () => {
      if (cancelled || modeRef.current !== 'idle') return
      const next = pickNext(idleLookRef.current, IDLE_LOOKS.length)
      idleLookRef.current = next
      const look = IDLE_LOOKS[next]
      applyParams({ gx: look.gx, gy: look.gy })
      // tiny brow breath
      applyParams({ browRaise: Math.random() * 0.12 })
      schedule(() => {
        if (!cancelled && modeRef.current === 'idle') {
          applyParams({ browRaise: 0 })
        }
      }, 600)
    }

    const runAlertCycle = () => {
      if (cancelled) return

      const nextInsight = pickNext(insightRef.current, INSIGHTS.length)
      const nextSlot = pickNext(slotRef.current, SLOTS.length)
      insightRef.current = nextInsight
      slotRef.current = nextSlot

      const insight = INSIGHTS[nextInsight]
      const slot = SLOTS[nextSlot]
      const id = `toast-${Date.now()}`
      const alertMode = modeForLevel(insight.level)

      setMode('attention')
      applyExpression('attention')
      applyParams({ gx: slot.gx, gy: slot.gy })
      setToast({ id, insight, slot: slot.id, phase: 'enter' })

      schedule(() => {
        if (cancelled) return
        setMode(alertMode)
        applyExpression(alertMode)
        setToast((prev) => (prev?.id === id ? { ...prev, phase: 'shown' } : prev))

        schedule(() => {
          if (cancelled) return
          setToast((prev) => (prev?.id === id ? { ...prev, phase: 'exit' } : prev))

          schedule(() => {
            if (cancelled) return
            setToast(null)
            // brief hold then return
            schedule(() => {
              if (cancelled) return
              returnToIdle()
              applyParams({ forceBlink: true })
              schedule(runAlertCycle, GAP_MS)
            }, 280)
          }, EXIT_MS)
        }, VISIBLE_MS)
      }, ENTER_MS)
    }

    const wanderInterval = setInterval(() => {
      if (!cancelled && modeRef.current === 'idle') wanderIdle()
    }, 3200)
    timersRef.current.push(wanderInterval)

    schedule(wanderIdle, 800)
    schedule(runAlertCycle, 1400)

    return () => {
      cancelled = true
      timersRef.current.forEach((id) => {
        clearTimeout(id)
        clearInterval(id)
      })
      timersRef.current = []
    }
  }, [enabled, reducedMotion])

  return { mode, toast, paramsRef }
}
