import { useState, useEffect } from 'react'
import GuardianEye from './guardian/GuardianEye'
import './Hero.css'

const LOGO_MARK = `${import.meta.env.BASE_URL}assets/logo-mark.svg`

export default function Hero() {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [entered, setEntered] = useState(false)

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
            <span className="hero-accent">A world of care.</span>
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

        <div className="hero-visual">
          <GuardianEye />
        </div>
      </div>
    </section>
  )
}
