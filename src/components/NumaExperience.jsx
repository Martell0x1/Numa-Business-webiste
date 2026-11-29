import { useReveal } from '../hooks/useReveal'
import './NumaExperience.css'

const PREVIEWS = [
  {
    title: 'Parent mobile app',
    body: 'A calm, clear view of your baby’s vital signs, sleep state, and environment at a glance.',
    tone: 'sand',
  },
  {
    title: 'Real-time dashboard',
    body: 'Live monitoring with continuous heart-rate, temperature, and movement updates.',
    tone: 'forest',
  },
  {
    title: 'Health & activity history',
    body: 'Trends over time so you can spot patterns and share insights with your pediatrician.',
    tone: 'mist',
  },
  {
    title: 'Alerts & notifications',
    body: 'Context-aware alerts that surface what matters without alarm fatigue.',
    tone: 'sand',
  },
]

export default function NumaExperience() {
  const headerRef = useReveal()
  const gridRef = useReveal()

  return (
    <section className="experience section band-mist" id="experience" aria-label="The Numa experience">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="kicker">Connected care</span>
          <h2>The Numa experience</h2>
          <p>
            See how Numa fits into your daily routine — from the nursery
            to wherever you are in the home. You can contact with doctor
            when you need guidance, so care stays connected beyond the nursery.
          </p>
        </div>

        <div className="experience-grid reveal" ref={gridRef}>
          {PREVIEWS.map((p, idx) => (
            <article key={p.title} className={`experience-card reveal-delay-${idx + 1}`}>
              <div className={`experience-preview tone-${p.tone}`} aria-hidden="true">
                <div className="preview-ring" />
                <div className="preview-core" />
                <div className="preview-bars">
                  <span /><span /><span /><span />
                </div>
              </div>
              <div className="experience-body">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
