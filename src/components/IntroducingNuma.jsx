import { useReveal } from '../hooks/useReveal'
import './IntroducingNuma.css'

const COMPONENTS = [
  {
    title: 'Smart Wearable',
    body:
      'A soft, infant-safe bracelet that continuously senses heart rate, body temperature, audio, and the surrounding environment.',
    icon: 'heart',
    features: ['Heart rate', 'Body temperature', 'Audio collection', 'Environmental monitoring'],
  },
  {
    title: 'Intelligent Vision',
    body:
      'Privacy-conscious computer vision that observes sleep positioning, movement, and activity without ever feeling like surveillance.',
    icon: 'eye',
    features: ['Sleep positioning', 'Movement detection', 'Activity monitoring', 'Computer vision analysis'],
  },
  {
    title: 'AI-Powered Intelligence',
    body:
      'On-device intelligence that classifies cries, analyzes sensor patterns, and surfaces early-warning insights before they become concerns.',
    icon: 'brain',
    features: ['Cry classification', 'Sensor pattern analysis', 'Early-warning inference', 'Context-aware notifications'],
  },
]

function Icon({ type }) {
  if (type === 'heart') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    )
  }
  if (type === 'eye') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M12 5c-5 0-9.27 3.11-11 7.5C2.73 16.89 7 20 12 20s9.27-3.11 11-7.5C21.27 8.11 17 5 12 5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8a3 3 0 100 6 3 3 0 000-6z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M12 2a4 4 0 00-4 4v1.1A4.5 4.5 0 004 11.5V13a4 4 0 003 3.87V19a3 3 0 003 3h4a3 3 0 003-3v-2.13A4 4 0 0020 13v-1.5A4.5 4.5 0 0016 7.1V6a4 4 0 00-4-4zm-2 4a2 2 0 114 0v1h-4V6zm-3 5.5A2.5 2.5 0 019.5 9H10v4H9a2 2 0 01-2-2v-1.5zM14 9h.5A2.5 2.5 0 0117 11.5V13a2 2 0 01-2 2h-1V9zm-4 10a1 1 0 01-1-1v-2h6v2a1 1 0 01-1 1h-4z" />
    </svg>
  )
}

export default function IntroducingNuma() {
  const headerRef = useReveal()
  const gridRef = useReveal()

  return (
    <section className="introducing section band-sand" id="introducing" aria-label="Introducing Numa">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="kicker">An integrated ecosystem</span>
          <h2>Introducing Numa</h2>
          <p>
            Numa brings wearable sensing, intelligent vision, and AI together
            into one continuous, reassuring picture of your baby’s wellbeing.
          </p>
        </div>

        <div className="component-grid reveal" ref={gridRef}>
          {COMPONENTS.map((comp, idx) => (
            <article key={comp.title} className={`component-card reveal-delay-${idx + 1}`}>
              <div className="component-icon">
                <Icon type={comp.icon} />
              </div>
              <h3>{comp.title}</h3>
              <p>{comp.body}</p>
              <ul className="feature-list">
                {comp.features.map((f) => (
                  <li key={f} className="feature-item">
                    <span className="feature-dot" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
