import { useReveal } from '../hooks/useReveal'
import './ProblemSection.css'

const CHALLENGES = [
  {
    title: 'Signals are easy to miss',
    body: 'Parents cannot continuously interpret every cry, movement, or change in breathing. Important cues can go unnoticed in the moments that matter most.',
  },
  {
    title: 'Video alone is not enough',
    body: 'Traditional monitors mainly provide video or basic room data. They show what is happening, but not what it means for a baby’s wellbeing.',
  },
  {
    title: 'Understanding behavior is hard',
    body: 'Distinguishing between a tired cry, hunger, or discomfort takes time and context. Parents are left guessing instead of being guided.',
  },
  {
    title: 'Monitoring stops at the nursery',
    body: 'Most systems are tied to a single screen or room. Parents cannot stay connected to their baby’s status when they are elsewhere in the home.',
  },
]

export default function ProblemSection() {
  const headerRef = useReveal()
  const gridRef = useReveal()

  return (
    <section className="problem section band-mist" id="problem" aria-label="The problem">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="kicker">The challenge</span>
          <h2>Why traditional monitors fall short</h2>
          <p>
            Infant monitoring should bring peace of mind, not more uncertainty.
            Today’s tools leave gaps that intelligent technology can close.
          </p>
        </div>

        <div className="challenge-grid reveal" ref={gridRef}>
          {CHALLENGES.map((challenge, idx) => (
            <article
              key={challenge.title}
              className={`challenge-item reveal-delay-${idx + 1}`}
            >
              <span className="challenge-number" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3>{challenge.title}</h3>
              <p>{challenge.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
