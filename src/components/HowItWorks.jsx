import { useReveal } from '../hooks/useReveal'
import './HowItWorks.css'

const STEPS = [
  { title: 'Wearable & Camera', desc: 'The smart bracelet and intelligent vision begin continuous, gentle monitoring.' },
  { title: 'Edge Processing', desc: 'Sensor data is processed locally on the device for speed and privacy.' },
  { title: 'Secure Transmission', desc: 'Insights are sent to the cloud over an encrypted connection.' },
  { title: 'Cloud Intelligence', desc: 'AI analyzes patterns for cry classification and early-warning signals.' },
  { title: 'Insights & Notifications', desc: 'Parents receive clear, context-aware updates through the Numa app.' },
  { title: 'Parent Action', desc: 'Reassured and informed, parents respond with confidence and care.' },
]

export default function HowItWorks() {
  const headerRef = useReveal()
  const processRef = useReveal()

  return (
    <section className="how-it-works section" id="how-it-works" aria-label="How it works">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="kicker">The journey</span>
          <h2>How Numa works</h2>
          <p>
            From sensing to insight, every step is designed around your
            baby’s safety and your peace of mind.
          </p>
        </div>

        <ol className="process reveal" ref={processRef}>
          {STEPS.map((step, idx) => (
            <li key={step.title} className={`process-step reveal-delay-${Math.min(idx + 1, 6)}`}>
              <div className="step-marker">{idx + 1}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
