import { useEffect, useRef, useState, useCallback } from 'react'
import {
  INSIGHTS,
  SLOTS,
  modeForLevel,
  pickNext,
  nodeIdFromSource,
  nodeById,
  slotNearNode,
  vitalsForInsight,
  pushSpark,
  DEMO_SCENARIOS,
} from './insights'
import { expressionForMode } from './EyeExpressionController'

const PULSE_MS = 720
const ATTENTION_MS = 380
const TOAST_ENTER_MS = 650
const VISIBLE_MS = 4200
const EXIT_MS = 900
const GAP_MS = 1400
const IDLE_LOOKS = [
  { gx: 0, gy: 0 },
  { gx: 0.12, gy: 0.06 },
  { gx: -0.1, gy: -0.04 },
  { gx: 0.08, gy: -0.06 },
  { gx: -0.14, gy: 0.05 },
]

const INITIAL_VITALS = {
  hr: 118,
  temp: 36.8,
  humidity: 48,
  hrSeries: [114, 116, 115, 118, 117, 119, 118, 120, 118],
  tempSeries: [36.7, 36.8, 36.8, 36.7, 36.9, 36.8, 36.8],
  humiditySeries: [46, 47, 48, 47, 49, 48, 48],
}

/**
 * Alert-driven eye state machine.
 * Pulse from sensor → gaze → toast. Does NOT track the mouse.
 */
export function useEyeController({ enabled = true, reducedMotion = false } = {}) {
  const [mode, setMode] = useState('idle')
  const [toast, setToast] = useState(null)
  const [status, setStatus] = useState('Monitoring Active')
  const [severity, setSeverity] = useState('idle')
  const [pulse, setPulse] = useState(null)
  const [phoneNote, setPhoneNote] = useState(null)
  const [demoPaused, setDemoPaused] = useState(false)
  const [activeScenario, setActiveScenario] = useState(null)
  const [vitals, setVitals] = useState(INITIAL_VITALS)

  const paramsRef = useRef({
    gx: 0,
    gy: 0,
    forceBlink: false,
    ...expressionForMode('idle'),
  })

  const insightRef = useRef(0)
  const slotRef = useRef(0)
  const idleLookRef = useRef(0)
  const timersRef = useRef([])
  const wanderRef = useRef(null)
  const modeRef = useRef('idle')
  const demoPausedRef = useRef(false)
  const runIdRef = useRef(0)
  const vitalsRef = useRef(INITIAL_VITALS)
  const cancelledRef = useRef(false)
  const cycleFnRef = useRef(null)

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }, [])

  const schedule = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms)
    timersRef.current.push(id)
    return id
  }, [])

  const applyParams = useCallback((partial) => {
    paramsRef.current = { ...paramsRef.current, forceBlink: false, ...partial }
  }, [])

  const applyExpression = useCallback(
    (nextMode) => {
      applyParams(expressionForMode(nextMode))
    },
    [applyParams]
  )

  const updateVitals = useCallback((insight) => {
    const prev = vitalsRef.current
    const nextVals = vitalsForInsight(insight, prev)
    const next = {
      ...nextVals,
      hrSeries: pushSpark(prev.hrSeries, nextVals.hr),
      tempSeries: pushSpark(prev.tempSeries, nextVals.temp),
      humiditySeries: pushSpark(prev.humiditySeries, nextVals.humidity),
    }
    vitalsRef.current = next
    setVitals(next)
  }, [])

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    demoPausedRef.current = demoPaused
  }, [demoPaused])

  // Core alert runner — used by auto cycle and Try-it chips
  const playInsight = useCallback(
    (insight, options = {}) => {
      if (cancelledRef.current || !enabled) return
      const { resumeAfter = !demoPausedRef.current } = options

      clearTimers()
      runIdRef.current += 1
      const runId = runIdRef.current

      const nodeId = nodeIdFromSource(insight.source)
      const node = nodeById(nodeId)
      const slot = slotNearNode(nodeId)
      const id = `toast-${Date.now()}`
      const alertMode = modeForLevel(insight.level)

      setToast(null)
      setPhoneNote(null)
      setPulse(null)
      setSeverity('idle')
      setStatus('Checking…')
      setMode('attention')
      applyExpression('attention')

      // 1) Pulse from sensor node → eye
      setPulse({ id: `pulse-${id}`, nodeId, key: Date.now() })

      schedule(() => {
        if (cancelledRef.current || runId !== runIdRef.current) return

        // 2) Eye looks toward the sensing node
        applyParams({ gx: node.gx, gy: node.gy })
        setPulse((p) => (p?.id === `pulse-${id}` ? { ...p, arrived: true } : p))

        schedule(() => {
          if (cancelledRef.current || runId !== runIdRef.current) return

          // 3) Card appears; severity reaction
          setMode(alertMode)
          applyExpression(alertMode)
          setSeverity(insight.level)
          updateVitals(insight)
          setToast({ id, insight, slot: slot.id, phase: 'enter', nodeId })

          if (insight.level === 'danger') {
            setPhoneNote({
              id: `phone-${id}`,
              text: insight.text,
              phase: 'enter',
            })
          }

          schedule(() => {
            if (cancelledRef.current || runId !== runIdRef.current) return
            setToast((prev) => (prev?.id === id ? { ...prev, phase: 'shown' } : prev))
            if (insight.level === 'danger') {
              setPhoneNote((prev) =>
                prev?.id === `phone-${id}` ? { ...prev, phase: 'shown' } : prev
              )
              setStatus('Parent notified')
            } else {
              setStatus(
                insight.level === 'normal' ? 'Monitoring Active' : 'Checking…'
              )
            }

            schedule(() => {
              if (cancelledRef.current || runId !== runIdRef.current) return
              setToast((prev) => (prev?.id === id ? { ...prev, phase: 'exit' } : prev))
              setPhoneNote((prev) =>
                prev?.id === `phone-${id}` ? { ...prev, phase: 'exit' } : prev
              )

              schedule(() => {
                if (cancelledRef.current || runId !== runIdRef.current) return
                setToast(null)
                setPhoneNote(null)
                setPulse(null)

                schedule(() => {
                  if (cancelledRef.current || runId !== runIdRef.current) return
                  setMode('idle')
                  setSeverity('idle')
                  setStatus('Monitoring Active')
                  setActiveScenario(null)
                  applyParams({ gx: 0, gy: 0, ...expressionForMode('idle'), forceBlink: true })

                  if (resumeAfter && !demoPausedRef.current && cycleFnRef.current) {
                    schedule(() => cycleFnRef.current?.(), GAP_MS)
                  }
                }, 280)
              }, EXIT_MS)
            }, VISIBLE_MS)
          }, TOAST_ENTER_MS)
        }, ATTENTION_MS)
      }, PULSE_MS)
    },
    [enabled, clearTimers, schedule, applyParams, applyExpression, updateVitals]
  )

  const runAlertCycle = useCallback(() => {
    if (cancelledRef.current || demoPausedRef.current || !enabled) return

    const nextInsight = pickNext(insightRef.current, INSIGHTS.length)
    const nextSlot = pickNext(slotRef.current, SLOTS.length)
    insightRef.current = nextInsight
    slotRef.current = nextSlot
    playInsight(INSIGHTS[nextInsight], { resumeAfter: true })
  }, [enabled, playInsight])

  useEffect(() => {
    cycleFnRef.current = runAlertCycle
  }, [runAlertCycle])

  const triggerScenario = useCallback(
    (scenarioId) => {
      const scenario = DEMO_SCENARIOS.find((s) => s.id === scenarioId)
      if (!scenario) return
      setDemoPaused(true)
      demoPausedRef.current = true
      setActiveScenario(scenarioId)
      playInsight(scenario.insight, { resumeAfter: false })
    },
    [playInsight]
  )

  const resumeAuto = useCallback(() => {
    setDemoPaused(false)
    demoPausedRef.current = false
    setActiveScenario(null)
    schedule(() => cycleFnRef.current?.(), 600)
  }, [schedule])

  useEffect(() => {
    clearTimers()
    if (wanderRef.current) {
      clearInterval(wanderRef.current)
      wanderRef.current = null
    }
    cancelledRef.current = false

    if (!enabled) return undefined

    if (reducedMotion) {
      const insight = INSIGHTS[0]
      const nodeId = nodeIdFromSource(insight.source)
      const slot = slotNearNode(nodeId)
      const frame = requestAnimationFrame(() => {
        setToast({ id: 'static', insight, slot: slot.id, phase: 'shown', nodeId })
        setMode(modeForLevel(insight.level))
        setSeverity(insight.level)
        setStatus('Monitoring Active')
        applyParams({
          gx: nodeById(nodeId).gx,
          gy: nodeById(nodeId).gy,
          ...expressionForMode(modeForLevel(insight.level)),
        })
        updateVitals(insight)
      })
      return () => cancelAnimationFrame(frame)
    }

    const wanderIdle = () => {
      if (cancelledRef.current || modeRef.current !== 'idle' || demoPausedRef.current) return
      const next = pickNext(idleLookRef.current, IDLE_LOOKS.length)
      idleLookRef.current = next
      const look = IDLE_LOOKS[next]
      applyParams({
        gx: look.gx,
        gy: look.gy,
        openBias: 1 + (Math.random() - 0.5) * 0.04,
      })
      schedule(() => {
        if (!cancelledRef.current && modeRef.current === 'idle') {
          applyParams({ openBias: expressionForMode('idle').openBias })
        }
      }, 700)
    }

    wanderRef.current = setInterval(wanderIdle, 3200)

    schedule(wanderIdle, 800)
    if (!demoPausedRef.current) {
      schedule(() => cycleFnRef.current?.(), 1600)
    }

    return () => {
      cancelledRef.current = true
      clearTimers()
      if (wanderRef.current) {
        clearInterval(wanderRef.current)
        wanderRef.current = null
      }
    }
  }, [enabled, reducedMotion, clearTimers, schedule, applyParams, updateVitals])

  return {
    mode,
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
  }
}
