import { useReveal } from '../hooks/useReveal'
import './NumaExperience.css'

const asset = (file) => `${import.meta.env.BASE_URL}assets/experience/${file}`

const PREVIEWS = [
  {
    title: 'Parent mobile app',
    body: 'A calm, clear view of your baby’s vital signs, sleep state, and environment at a glance.',
    image: asset('mobile-app.jpg'),
    alt: 'Numa parent mobile app showing baby vitals and sleep state',
  },
  {
    title: 'Real-time dashboard',
    body: 'Live monitoring with continuous heart-rate, temperature, and movement updates.',
    image: asset('dashboard.jpg'),
    alt: 'Numa real-time dashboard with live heart rate and temperature',
  },
  {
    title: 'Health & activity history',
    body: 'Trends over time so you can spot patterns and share insights with your pediatrician.',
    image: asset('history.jpg'),
    alt: 'Numa health and activity history charts over time',
  },
  {
    title: 'Alerts & notifications',
    body: 'Context-aware alerts that surface what matters without alarm fatigue.',
    image: asset('alerts.jpg'),
    alt: 'Numa alerts and notifications list for gentle care insights',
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
              <div className="experience-preview">
                <img
                  src={p.image}
                  alt={p.alt}
                  className="experience-preview-img"
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                />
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
