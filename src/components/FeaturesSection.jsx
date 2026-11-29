import { useReveal } from '../hooks/useReveal'
import './FeaturesSection.css'

const FEATURES = [
  {
    title: 'Smart wearable monitoring',
    body: 'Continuous heart-rate, temperature, and audio sensing from a soft infant-safe bracelet.',
    icon: 'band',
  },
  {
    title: 'AI cry detection',
    body: 'On-device intelligence that classifies cry types so parents understand what their baby needs.',
    icon: 'cry',
  },
  {
    title: 'Computer vision',
    body: 'Privacy-first vision that tracks sleep positioning, movement, and activity in the nursery.',
    icon: 'vision',
  },
  {
    title: 'Sleep position analysis',
    body: 'Alerts and guidance around safe sleep positioning, reviewed with care and context.',
    icon: 'sleep',
  },
  {
    title: 'Environmental monitoring',
    body: 'Room temperature and ambient conditions tracked alongside your baby’s vital signs.',
    icon: 'env',
  },
  {
    title: 'Intelligent alerts',
    body: 'Context-aware notifications surface what matters, reducing noise and false alarms.',
    icon: 'alert',
  },
]

function FeatureIcon({ type }) {
  const icons = {
    band: (
      <path fill="currentColor" d="M7 2a2 2 0 00-2 2v16a2 2 0 002 2h10a2 2 0 002-2V4a2 2 0 00-2-2H7zm0 2h10v16H7V4zm2 3h6v2H9V7zm0 4h6v2H9v-2zm0 4h4v2H9v-2z" />
    ),
    cry: (
      <path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20zm-3.5 8.5a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm7 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zM8.2 15.2a.75.75 0 011.05.1c.7.85 1.7 1.35 2.75 1.35s2.05-.5 2.75-1.35a.75.75 0 111.15.96A5.1 5.1 0 0112 18.1a5.1 5.1 0 01-3.9-1.84.75.75 0 01.1-1.06z" />
    ),
    vision: (
      <path fill="currentColor" d="M12 5C7 5 2.73 8.11 1 12.5 2.73 16.89 7 20 12 20s9.27-3.11 11-7.5C21.27 8.11 17 5 12 5zm0 12a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm0-2.5a2 2 0 100-4 2 2 0 000 4z" />
    ),
    sleep: (
      <path fill="currentColor" d="M12.5 2l1.2 2.6L16.5 6l-2.8.6L12.5 9l-1.2-2.4L8.5 6l2.8-.4L12.5 2zM4 11h8v2H4v-2zm2 4h10v2H6v-2zm-2 4h14v2H4v-2zM18 11.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
    ),
    env: (
      <path fill="currentColor" d="M12 2a1 1 0 011 1v1.06A7.002 7.002 0 0119 11h1a1 1 0 110 2h-1.06A7.002 7.002 0 0113 19.94V21a1 1 0 11-2 0v-1.06A7.002 7.002 0 015 13H4a1 1 0 110-2h1.06A7.002 7.002 0 0111 4.06V3a1 1 0 011-1zm0 4a5 5 0 100 10 5 5 0 000-10z" />
    ),
    alert: (
      <path fill="currentColor" d="M12 3a1 1 0 01.87.5l8 14A1 1 0 0120 19H4a1 1 0 01-.87-1.5l8-14A1 1 0 0112 3zm0 5a1 1 0 00-1 1v4a1 1 0 002 0V9a1 1 0 00-1-1zm0 8a1.25 1.25 0 100 2.5A1.25 1.25 0 0012 16z" />
    ),
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icons[type]}
    </svg>
  )
}

export default function FeaturesSection() {
  const headerRef = useReveal()
  const gridRef = useReveal()

  return (
    <section className="features section band-sand" id="features" aria-label="Features">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="kicker">Thoughtful by design</span>
          <h2>Intelligent features</h2>
          <p>
            Every capability is built around one question: does this help a
            parent feel more connected and more confident?
          </p>
        </div>

        <div className="feature-grid reveal" ref={gridRef}>
          {FEATURES.map((feature, idx) => (
            <article key={feature.title} className={`feature-card reveal-delay-${(idx % 6) + 1}`}>
              <div className="feature-icon">
                <FeatureIcon type={feature.icon} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
