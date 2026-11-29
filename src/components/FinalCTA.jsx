import { useReveal } from '../hooks/useReveal'
import './FinalCTA.css'

export default function FinalCTA() {
  const contentRef = useReveal()

  return (
    <section className="final-cta section band-forest" id="cta" aria-label="Final call to action">
      <div className="cta-atmosphere" aria-hidden="true">
        <span className="cta-ring cta-ring-1" />
        <span className="cta-ring cta-ring-2" />
      </div>
      <div className="container">
        <div className="cta-content reveal" ref={contentRef}>
          <span className="kicker">Ready to learn more?</span>
          <h2>Because every little moment matters.</h2>
          <p>
            Discover a smarter approach to infant monitoring, built around
            care, intelligence, and peace of mind.
          </p>
          <a href="#contact" className="btn btn--primary cta-btn">
            Discover Numa
          </a>
        </div>
      </div>
    </section>
  )
}
