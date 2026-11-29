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

/** Farther slots around the eye */
const SLOTS = [
  { id: 'top', lookX: 0, lookY: -10 },
  { id: 'top-right', lookX: 9, lookY: -7 },
  { id: 'right', lookX: 12, lookY: 0 },
  { id: 'bottom-right', lookX: 9, lookY: 7 },
  { id: 'bottom-left', lookX: -9, lookY: 7 },
  { id: 'left', lookX: -12, lookY: 0 },
  { id: 'top-left', lookX: -9, lookY: -7 },
]

const LEVEL_LABEL = {
  normal: 'Normal',
  warning: 'Caution',
  danger: 'Alert',
}

const ENTER_MS = 1100
const VISIBLE_MS = 4200
const EXIT_MS = 900
const GAP_MS = 900

function InsightIcon({ name }) {
  switch (name) {
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      )
    case 'thermometer':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill="currentColor" d="M15 13V5a3 3 0 10-6 0v8a4 4 0 106 0zm-3 6a2 2 0 110-4 2 2 0 010 4zm1-6.17V5a1 1 0 10-2 0v7.83a2.99 2.99 0 002 0z" />
        </svg>
      )
    case 'roll':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill="currentColor" d="M12 4a4 4 0 110 8 4 4 0 010-8zm0 10c-4.42 0-8 1.79-8 4v1h6.18A6.98 6.98 0 0112 18c1.1 0 2.14.25 3.07.7.6-.4 1.3-.7 2.05-.7H20v-1c0-2.21-3.58-4-8-4zm5.5 3a2.5 2.5 0 100 5l.7-.7.8.8.7-.7-.8-.8.7-.7a2.5 2.5 0 00-2.8-.9z" />
        </svg>
      )
    case 'moon':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill="currentColor" d="M12.1 2a9.9 9.9 0 00-1.05.06 8 8 0 108.9 12.7A10 10 0 0112.1 2zm.4 17.8A8 8 0 0111.2 4.1a8 8 0 101.3 15.7z" />
        </svg>
      )
    case 'droplet':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill="currentColor" d="M12 2.7C9.2 6.1 6 10.1 6 13.5A6 6 0 0012 19.5a6 6 0 006-6c0-3.4-3.2-7.4-6-10.8zM9.5 14c0-1.8 1.2-3.7 2.5-5.5 1.3 1.8 2.5 3.7 2.5 5.5a2.5 2.5 0 11-5 0z" />
        </svg>
      )
    case 'audio':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill="currentColor" d="M12 3a1 1 0 00-1 1v8.17A3 3 0 109 15V8h2v7a1 1 0 102 0V4a1 1 0 00-1-1zm-5.5 8a1 1 0 00-1 1v1.5a6.5 6.5 0 0013 0V12a1 1 0 10-2 0v1.5a4.5 4.5 0 01-9 0V12a1 1 0 00-1-1z" />
        </svg>
      )
    case 'lungs':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill="currentColor" d="M12 3v7.2c0 .4.2.8.5 1L15 13.5V20a2 2 0 002 2h.5A3.5 3.5 0 0021 18.5V12c0-3.2-2-6-5-7.2A4.2 4.2 0 0012 3zm0 0v7.2c0 .4-.2.8-.5 1L9 13.5V20a2 2 0 01-2 2H6.5A3.5 3.5 0 013 18.5V12c0-3.2 2-6 5-7.2A4.2 4.2 0 0112 3z" />
        </svg>
      )
    case 'activity':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill="currentColor" d="M3.5 13h3.1l2.1-5.4a1 1 0 011.9.1L13 17.2l1.6-3.7a1 1 0 01.9-.6H20.5a1 1 0 010 2h-4.3l-2.4 5.6a1 1 0 01-1.9-.1L9.5 9.8 7.9 14a1 1 0 01-.9.6H3.5a1 1 0 010-2z" />
        </svg>
      )
    case 'stillness':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 2a8 8 0 110 16 8 8 0 010-16zm-1 3h2v6h-2V7zm0 8h2v2h-2v-2z" />
        </svg>
      )
    case 'camera':
      return (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill="currentColor" d="M9 4l1.2 1.6c.2.3.5.4.8.4H17a3 3 0 013 3v8a3 3 0 01-3 3H7a3 3 0 01-3-3V9a3 3 0 013-3h.8c.3 0 .6-.1.8-.4L9 4zm3 5.5A3.5 3.5 0 1015.5 13 3.5 3.5 0 0012 9.5zm0 2A1.5 1.5 0 1110.5 13 1.5 1.5 0 0112 11.5z" />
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

function pickNext(prevIndex, length) {
  if (length <= 1) return 0
  let next = Math.floor(Math.random() * length)
  while (next === prevIndex) next = Math.floor(Math.random() * length)
  return next
}

function WatchingEye({ reaction, lookX, lookY, reducedMotion }) {
  return (
    <div
      className={[
        'watch-eye',
        `watch-eye--${reaction}`,
        reducedMotion ? 'is-reduced' : '',
      ].join(' ')}
      aria-hidden="true"
    >
      <div className="watch-eye-glow" />
      <svg className="watch-eye-svg" viewBox="0 0 200 140" focusable="false">
        <defs>
          <radialGradient id="irisGrad" cx="42%" cy="38%" r="62%">
            <stop offset="0%" stopColor="#E9D8C5" />
            <stop offset="35%" stopColor="#C9A882" />
            <stop offset="70%" stopColor="#6B8A72" />
            <stop offset="100%" stopColor="#214C32" />
          </radialGradient>
          <radialGradient id="scleraGrad" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="80%" stopColor="#FAF9F6" />
            <stop offset="100%" stopColor="#EFE4D6" />
          </radialGradient>
          <clipPath id="eyeOpenClip">
            <ellipse cx="100" cy="72" rx="68" ry="34" />
          </clipPath>
        </defs>

        {/* Soft brow — morphs with reaction */}
        <path
          className="eye-brow eye-brow--idle"
          d="M42 34 C70 18, 130 18, 158 34"
          fill="none"
          stroke="#5A4638"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          className="eye-brow eye-brow--smile"
          d="M44 36 C72 22, 128 22, 156 36"
          fill="none"
          stroke="#5A4638"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          className="eye-brow eye-brow--angry"
          d="M40 28 C78 38, 122 38, 160 28"
          fill="none"
          stroke="#3D2E26"
          strokeWidth="3.4"
          strokeLinecap="round"
        />

        {/* Lower lid soft shadow */}
        <ellipse cx="100" cy="78" rx="66" ry="30" fill="rgba(33,76,50,0.05)" />

        {/* Eye white */}
        <g clipPath="url(#eyeOpenClip)">
          <ellipse className="eye-sclera" cx="100" cy="72" rx="68" ry="34" fill="url(#scleraGrad)" />

          {/* Iris + pupil group — looks toward alerts */}
          <g
            className="eye-gaze"
            style={{
              transform: `translate(${lookX}px, ${lookY}px)`,
            }}
          >
            <circle cx="100" cy="72" r="22" fill="url(#irisGrad)" />
            <circle cx="100" cy="72" r="22" fill="none" stroke="rgba(23,59,39,0.25)" strokeWidth="1.5" />
            <circle className="eye-pupil" cx="100" cy="72" r="9.5" fill="#173B27" />
            <circle cx="93" cy="65" r="4.2" fill="rgba(255,255,255,0.75)" />
            <circle cx="106" cy="78" r="2" fill="rgba(255,255,255,0.35)" />
          </g>
        </g>

        {/* Eyelid (blinks) */}
        <g className="eye-lid">
          <path
            d="M32 72 C32 72, 100 72, 168 72 C168 72, 140 38, 100 38 C60 38, 32 72, 32 72 Z"
            fill="#F3EEE7"
          />
          <path
            className="eye-lash-line"
            d="M36 70 C60 42, 140 42, 164 70"
            fill="none"
            stroke="#4A382E"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>

        {/* Lashes */}
        <g className="eye-lashes" stroke="#3D2E26" strokeLinecap="round" fill="none">
          <path d="M48 48 L42 36" strokeWidth="1.8" />
          <path d="M62 42 L58 28" strokeWidth="1.9" />
          <path d="M78 38 L76 24" strokeWidth="2" />
          <path d="M100 36 L100 22" strokeWidth="2.1" />
          <path d="M122 38 L124 24" strokeWidth="2" />
          <path d="M138 42 L142 28" strokeWidth="1.9" />
          <path d="M152 48 L158 36" strokeWidth="1.8" />
        </g>

        {/* Outer eye outline */}
        <ellipse
          cx="100"
          cy="72"
          rx="68"
          ry="34"
          fill="none"
          stroke="rgba(90,70,56,0.28)"
          strokeWidth="1.6"
        />

        {/* Reaction cue under the eye */}
        <path
          className="eye-reaction eye-reaction--idle"
          d="M78 112 Q100 112 122 112"
          fill="none"
          stroke="#C9A882"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          className="eye-reaction eye-reaction--smile"
          d="M76 110 Q100 124 124 110"
          fill="none"
          stroke="#C9A882"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          className="eye-reaction eye-reaction--neutral"
          d="M80 112 Q100 112 120 112"
          fill="none"
          stroke="#C4A06A"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          className="eye-reaction eye-reaction--angry"
          d="M78 116 Q100 108 122 116"
          fill="none"
          stroke="#B56B65"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export default function Hero() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [entered, setEntered] = useState(false)
  const [toast, setToast] = useState(null)
  const [reaction, setReaction] = useState('idle')
  const [look, setLook] = useState({ x: 0, y: 0 })
  const insightRef = useRef(0)
  const slotRef = useRef(0)
  const timersRef = useRef([])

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
      const slot = SLOTS[2]
      const insight = INSIGHTS[0]
      const id = requestAnimationFrame(() => {
        setToast({ id: 'static', insight, slot: slot.id, phase: 'shown' })
        setReaction(insight.level === 'normal' ? 'smile' : insight.level === 'danger' ? 'angry' : 'neutral')
        setLook({ x: slot.lookX, y: slot.lookY })
      })
      return () => cancelAnimationFrame(id)
    }

    let cancelled = false

    const schedule = (fn, ms) => {
      const id = setTimeout(fn, ms)
      timersRef.current.push(id)
      return id
    }

    const reactionFor = (level) => {
      if (level === 'normal') return 'smile'
      if (level === 'danger') return 'angry'
      return 'neutral'
    }

    const runCycle = () => {
      if (cancelled) return

      const nextInsight = pickNext(insightRef.current, INSIGHTS.length)
      const nextSlot = pickNext(slotRef.current, SLOTS.length)
      insightRef.current = nextInsight
      slotRef.current = nextSlot

      const insight = INSIGHTS[nextInsight]
      const slot = SLOTS[nextSlot]
      const id = `toast-${Date.now()}`

      setLook({ x: slot.lookX, y: slot.lookY })
      setReaction(reactionFor(insight.level))
      setToast({ id, insight, slot: slot.id, phase: 'enter' })

      schedule(() => {
        if (cancelled) return
        setToast((prev) => (prev?.id === id ? { ...prev, phase: 'shown' } : prev))

        schedule(() => {
          if (cancelled) return
          setToast((prev) => (prev?.id === id ? { ...prev, phase: 'exit' } : prev))

          schedule(() => {
            if (cancelled) return
            setToast(null)
            setReaction('idle')
            setLook({ x: 0, y: 0 })
            schedule(runCycle, GAP_MS)
          }, EXIT_MS)
        }, VISIBLE_MS)
      }, ENTER_MS)
    }

    schedule(runCycle, 700)

    return () => {
      cancelled = true
      timersRef.current.forEach(clearTimeout)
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
          <div className={`eye-stage ${reducedMotion ? 'is-reduced' : ''}`}>
            <WatchingEye
              reaction={reaction}
              lookX={look.x}
              lookY={look.y}
              reducedMotion={reducedMotion}
            />

            <div className="status">
              <span className="status-dot" />
              Monitoring Active
            </div>

            {toast && (
              <div
                className={[
                  'insight-toast',
                  `insight-toast--${toast.insight.level}`,
                  `insight-toast--${toast.slot}`,
                  `insight-toast--${toast.phase}`,
                ].join(' ')}
                role="status"
              >
                <div className="insight-toast-icon">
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
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
