import { useReveal } from '../hooks/useReveal'
import './AboutSection.css'

export default function AboutSection() {
  const contentRef = useReveal()
  const visualRef = useReveal()

  return (
    <section className="about section" id="about" aria-label="About Numa">
      <div className="container about-wrapper">
        <div className="about-content reveal" ref={contentRef}>
          <span className="kicker">Our story</span>
          <h2>Why Numa exists</h2>
          <p className="lead">
            Every parent knows the quiet vigil of watching a sleeping baby.
            Numa was built to honor that instinct — not replace it.
          </p>
          <p className="body">
            We believe infant monitoring should feel like care, not
            surveillance. That means soft technology that stays out of the
            way, intelligence that works quietly at the edge, and information
            that reaches parents clearly and calmly.
          </p>
          <div className="about-features">
            <div className="about-feature">
              <span className="about-feature-number">01</span>
              <div>
                <h4>Responsible by design</h4>
                <p>
                  Privacy-conscious monitoring with local processing and
                  encrypted communication.
                </p>
              </div>
            </div>
            <div className="about-feature">
              <span className="about-feature-number">02</span>
              <div>
                <h4>Always attentive</h4>
                <p>
                  Continuous multimodal observation that surfaces what
                  matters, when it matters.
                </p>
              </div>
            </div>
          </div>
          <a href="#contact" className="btn btn--primary about-cta">
            Get in touch
          </a>
        </div>

        <div className="about-visual reveal-scale" ref={visualRef} aria-hidden="true">
          <div className="about-orb">
            <svg viewBox="0 0 200 200" focusable="false">
              <circle cx="100" cy="100" r="90" fill="none" stroke="#E9D8C5" strokeWidth="2" />
              <circle cx="100" cy="100" r="68" fill="none" stroke="#D9B58D" strokeWidth="1.5" opacity="0.7" className="about-ring" />
              <circle cx="100" cy="100" r="42" fill="#FAF9F6" stroke="#214C32" strokeWidth="2.2" />
              <path
                d="M78 108c4 18 12 26 22 26s18-8 22-26"
                fill="#DCC8B5"
              />
              <path
                d="M82 104c4 14 10 20 18 20s14-6 18-20"
                fill="#D9B58D"
              />
              <circle cx="100" cy="78" r="11" fill="#C9A882" />
              <circle cx="100" cy="78" r="4" fill="#FAF9F6" />
            </svg>
          </div>
          <p className="about-caption">
            Designed around the rhythm of a little life.
          </p>
        </div>
      </div>
    </section>
  )
}
