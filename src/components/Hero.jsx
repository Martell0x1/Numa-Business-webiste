import { useState, useEffect, useRef } from 'react'
import './Hero.css'

const LOGO_MARK = `${import.meta.env.BASE_URL}assets/logo-mark.svg`

const INSIGHTS = [
  { text: 'Heartbeat is normal', source: 'Wearable IoT', level: 'normal', icon: 'heart' },
  { text: 'Body temperature is elevated', source: 'Sensor analytics', level: 'warning', icon: 'thermometer' },
  { text: 'Baby rolled onto their side', source: 'Computer vision', level: 'warning', icon: 'roll' },
  { text: 'Sleep position looks safe', source: 'Computer vision', level: 'normal', icon: 'moon' },
  { text: 'Room humidity is stable', source: 'Environmental IoT', level: 'normal', icon: 'droplet' },
  { text: 'Cry pattern suggests hunger', source: 'Edge AI audio', level: 'warning', icon: 'audio' },
  { text: 'Oxygen signal needs attention', source: 'Wearable IoT', level: 'danger', icon: 'lungs' },
  { text: 'Movement settled into rest', source: 'Vision + motion', level: 'normal', icon: 'activity' },
  { text: 'Nursery temperature is high', source: 'Environmental IoT', level: 'warning', icon: 'thermometer' },
  { text: 'Unusual stillness detected', source: 'AI pattern analysis', level: 'danger', icon: 'stillness' },
  { text: 'Breathing rhythm is steady', source: 'Sensor analytics', level: 'normal', icon: 'lungs' },
  { text: 'Face briefly obscured from camera', source: 'Computer vision', level: 'warning', icon: 'camera' },
]

/** Slots around the circle — no bottom-center so "Monitoring Active" stays clear */
const SLOTS = [
  'top',
  'top-right',
  'right',
  'mid-right',
  'mid-left',
  'left',
  'top-left',
]

const LEVEL_LABEL = {
  normal: 'Normal',
  warning: 'Caution',
  danger: 'Alert',
}

const MAX_VISIBLE = 3
const SPAWN_MS = 2200
const VISIBLE_MS = 6200
const ENTER_MS = 1200
const EXIT_MS = 900

function InsightIcon({ name }) {
  switch (name) {
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      )
    case 'thermometer':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M15 13V5a3 3 0 10-6 0v8a4 4 0 106 0zm-3 6a2 2 0 110-4 2 2 0 010 4zm1-6.17V5a1 1 0 10-2 0v7.83a2.99 2.99 0 002 0z"
          />
        </svg>
      )
    case 'roll':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M12 4a4 4 0 110 8 4 4 0 010-8zm0 10c-4.42 0-8 1.79-8 4v1h6.18A6.98 6.98 0 0112 18c1.1 0 2.14.25 3.07.7.6-.4 1.3-.7 2.05-.7H20v-1c0-2.21-3.58-4-8-4zm5.5 3a2.5 2.5 0 100 5l.7-.7.8.8.7-.7-.8-.8.7-.7a2.5 2.5 0 00-2.8-.9z"
          />
        </svg>
      )
    case 'moon':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M12.1 2a9.9 9.9 0 00-1.05.06 8 8 0 108.9 12.7A10 10 0 0112.1 2zm.4 17.8A8 8 0 0111.2 4.1a8 8 0 101.3 15.7z"
          />
        </svg>
      )
    case 'droplet':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M12 2.7C9.2 6.1 6 10.1 6 13.5A6 6 0 0012 19.5a6 6 0 006-6c0-3.4-3.2-7.4-6-10.8zM9.5 14c0-1.8 1.2-3.7 2.5-5.5 1.3 1.8 2.5 3.7 2.5 5.5a2.5 2.5 0 11-5 0z"
          />
        </svg>
      )
    case 'audio':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M12 3a1 1 0 00-1 1v8.17A3 3 0 109 15V8h2v7a1 1 0 102 0V4a1 1 0 00-1-1zm-5.5 8a1 1 0 00-1 1v1.5a6.5 6.5 0 0013 0V12a1 1 0 10-2 0v1.5a4.5 4.5 0 01-9 0V12a1 1 0 00-1-1z"
          />
        </svg>
      )
    case 'lungs':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M12 3v7.2c0 .4.2.8.5 1L15 13.5V20a2 2 0 002 2h.5A3.5 3.5 0 0021 18.5V12c0-3.2-2-6-5-7.2A4.2 4.2 0 0012 3zm0 0v7.2c0 .4-.2.8-.5 1L9 13.5V20a2 2 0 01-2 2H6.5A3.5 3.5 0 013 18.5V12c0-3.2 2-6 5-7.2A4.2 4.2 0 0112 3z"
          />
        </svg>
      )
    case 'activity':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M3.5 13h3.1l2.1-5.4a1 1 0 011.9.1L13 17.2l1.6-3.7a1 1 0 01.9-.6H20.5a1 1 0 010 2h-4.3l-2.4 5.6a1 1 0 01-1.9-.1L9.5 9.8 7.9 14a1 1 0 01-.9.6H3.5a1 1 0 010-2z"
          />
        </svg>
      )
    case 'stillness':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 2a8 8 0 110 16 8 8 0 010-16zm-1 3h2v6h-2V7zm0 8h2v2h-2v-2z"
          />
        </svg>
      )
    case 'camera':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M9 4l1.2 1.6c.2.3.5.4.8.4H17a3 3 0 013 3v8a3 3 0 01-3 3H7a3 3 0 01-3-3V9a3 3 0 013-3h.8c.3 0 .6-.1.8-.4L9 4zm3 5.5A3.5 3.5 0 1015.5 13 3.5 3.5 0 0012 9.5zm0 2A1.5 1.5 0 1110.5 13 1.5 1.5 0 0112 11.5z"
          />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <circle cx="12" cy="12" r="8" fill="currentColor" />
        </svg>
      )
  }
}

function pickAvailable(used, pool) {
  const free = pool.filter((item) => !used.has(item))
  const choices = free.length ? free : pool
  return choices[Math.floor(Math.random() * choices.length)]
}

export default function Hero() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [entered, setEntered] = useState(false)
  const [toasts, setToasts] = useState([])
  const toastsRef = useRef([])
  const timersRef = useRef([])
  const idRef = useRef(0)

  useEffect(() => {
    toastsRef.current = toasts
  }, [toasts])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    if (!entered) return

    if (reducedMotion) {
      const staticToasts = [0, 2, 5].map((slotIdx, i) => ({
        id: `static-${i}`,
        insight: INSIGHTS[i * 3],
        slot: SLOTS[slotIdx],
        phase: 'shown',
      }))
      const id = requestAnimationFrame(() => {
        toastsRef.current = staticToasts
        setToasts(staticToasts)
      })
      return () => cancelAnimationFrame(id)
    }

    let cancelled = false

    const schedule = (fn, ms) => {
      const id = setTimeout(fn, ms)
      timersRef.current.push(id)
      return id
    }

    const updateToast = (id, patch) => {
      setToasts((prev) => {
        const next = prev.map((t) => (t.id === id ? { ...t, ...patch } : t))
        toastsRef.current = next
        return next
      })
    }

    const removeToast = (id) => {
      setToasts((prev) => {
        const next = prev.filter((t) => t.id !== id)
        toastsRef.current = next
        return next
      })
    }

    const spawnToast = () => {
      if (cancelled) return

      const active = toastsRef.current.filter((t) => t.phase !== 'exit')
      if (active.length >= MAX_VISIBLE) return

      const usedSlots = new Set(toastsRef.current.map((t) => t.slot))
      const usedInsights = new Set(toastsRef.current.map((t) => t.insight.text))
      const slot = pickAvailable(usedSlots, SLOTS)
      const insightText = pickAvailable(
        usedInsights,
        INSIGHTS.map((item) => item.text)
      )
      const insightData = INSIGHTS.find((item) => item.text === insightText) ?? INSIGHTS[0]
      const id = `toast-${idRef.current++}`
      const toast = { id, insight: insightData, slot, phase: 'enter' }

      setToasts((prev) => {
        const next = [...prev, toast]
        toastsRef.current = next
        return next
      })

      schedule(() => {
        if (cancelled) return
        updateToast(id, { phase: 'shown' })

        schedule(() => {
          if (cancelled) return
          updateToast(id, { phase: 'exit' })

          schedule(() => {
            if (cancelled) return
            removeToast(id)
          }, EXIT_MS)
        }, VISIBLE_MS)
      }, ENTER_MS)
    }

    schedule(spawnToast, 600)
    schedule(spawnToast, 1800)
    schedule(spawnToast, 3200)

    const interval = setInterval(spawnToast, SPAWN_MS)
    timersRef.current.push(interval)

    return () => {
      cancelled = true
      timersRef.current.forEach((id) => {
        clearTimeout(id)
        clearInterval(id)
      })
      timersRef.current = []
    }
  }, [reducedMotion, entered])

  return (
    <section
      className={`hero ${reducedMotion ? 'hero--reduced' : ''} ${entered ? 'hero--entered' : ''}`}
      id="hero"
      aria-label="Hero"
    >
      <div className="hero-atmosphere" aria-hidden="true">
        <span className="hero-blob hero-blob--sand" />
        <span className="hero-blob hero-blob--forest" />
        <span className="hero-grain" />
      </div>

      <div className="container hero-wrapper">
        <div className="hero-content">
          <div className="hero-brand">
            <img src={LOGO_MARK} alt="" className="hero-mark" width="48" height="48" />
            <span className="hero-wordmark">NUMA</span>
          </div>
          <h1>
            A little life.
            <br />
            A world of care.
          </h1>
          <p className="hero-description">
            Intelligent infant monitoring that brings wearable sensing, vision,
            and AI together — so parents stay calmly connected to their baby&apos;s
            wellbeing.
          </p>
          <div className="hero-actions">
            <a href="#features" className="btn btn--primary">
              Discover Numa
            </a>
            <a href="#how-it-works" className="btn btn--outline">
              How It Works
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className={`guardian ${reducedMotion ? 'is-reduced' : ''}`}>
            <div className="ring ring-1" />
            <div className="ring ring-2" />
            <div className="ring ring-3" />
            <div className="scanner" />

            <div className="orbits">
              <div className="orbit orbit-1"><span className="dot" /></div>
              <div className="orbit orbit-2"><span className="dot" /></div>
              <div className="orbit orbit-3"><span className="dot" /></div>
            </div>

            <div className="core">
              <span className="core-aura" />
              <span className="core-breath" />
              <svg className="guardian-mark" viewBox="0 0 120 120" focusable="false">
                <defs>
                  <radialGradient id="coreFill" cx="38%" cy="32%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#FAF9F6" />
                    <stop offset="100%" stopColor="#E9D8C5" />
                  </radialGradient>
                  <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#D9B58D" stopOpacity="0.15" />
                    <stop offset="50%" stopColor="#D9B58D" stopOpacity="1" />
                    <stop offset="100%" stopColor="#D9B58D" stopOpacity="0.15" />
                  </linearGradient>
                </defs>

                {/* Soft disc */}
                <circle cx="60" cy="60" r="46" fill="url(#coreFill)" />

                {/* Protective rings */}
                <circle
                  className="mark-ring mark-ring-outer"
                  cx="60"
                  cy="60"
                  r="42"
                  fill="none"
                  stroke="#214C32"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="4 7"
                  opacity="0.35"
                />
                <circle
                  className="mark-ring mark-ring-mid"
                  cx="60"
                  cy="60"
                  r="34"
                  fill="none"
                  stroke="#214C32"
                  strokeWidth="2.4"
                  opacity="0.55"
                />

                {/* Monitoring arc */}
                <path
                  className="mark-arc"
                  d="M 30 62 A 30 30 0 0 1 90 62"
                  fill="none"
                  stroke="url(#arcGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Care figure — refined logo-inspired form */}
                <g className="mark-figure">
                  <path
                    d="M44 74c3.5 12 9.5 18 16 18s12.5-6 16-18"
                    fill="#DCC8B5"
                    opacity="0.9"
                  />
                  <path
                    d="M47 70c3.2 10 8 14.5 13 14.5s9.8-4.5 13-14.5"
                    fill="#D9B58D"
                  />
                  <path
                    d="M50 68c2.5 7.5 6 10.5 10 10.5s7.5-3 10-10.5"
                    fill="#C9A882"
                    opacity="0.85"
                  />
                  <circle cx="60" cy="48" r="9" fill="#C9A882" />
                  <circle cx="60" cy="48" r="3.4" fill="#FAF9F6" />
                  <circle cx="60" cy="48" r="1.5" fill="#173B27" className="mark-pupil" />
                </g>

                {/* Living heartbeat */}
                <path
                  className="mark-heartbeat"
                  d="M38 88 H48 L52 82 L56 94 L61 78 L65 88 H82"
                  fill="none"
                  stroke="#214C32"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.55"
                />
              </svg>
            </div>

            <div className="status">
              <span className="status-dot" />
              Monitoring Active
            </div>

            {toasts.map((toast) => (
              <div
                key={toast.id}
                className={[
                  'insight-toast',
                  `insight-toast--${toast.insight.level}`,
                  `insight-toast--${toast.slot}`,
                  `insight-toast--${toast.phase}`,
                ].join(' ')}
                role="status"
              >
                <div className="insight-toast-icon" aria-hidden="true">
                  <InsightIcon name={toast.insight.icon} />
                </div>
                <div className="insight-toast-body">
                  <div className="insight-toast-meta">
                    <span className="insight-toast-level">{LEVEL_LABEL[toast.insight.level]}</span>
                    <span className="insight-toast-source">{toast.insight.source}</span>
                  </div>
                  <p className="insight-toast-text">{toast.insight.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
