import './PhoneNotify.css'

/**
 * Small phone mockup — danger alerts travel here (baby → NUMA → parent).
 */
export default function PhoneNotify({ note, active = false }) {
  return (
    <div
      className={[
        'phone-notify',
        active || note ? 'is-lit' : '',
        note ? `is-${note.phase}` : '',
      ].join(' ')}
      aria-hidden="true"
    >
      <svg className="phone-notify-path" viewBox="0 0 80 120" preserveAspectRatio="none">
        <path
          className="phone-notify-line"
          d="M 8 8 C 28 28, 36 48, 40 72"
          fill="none"
        />
        {note && note.phase !== 'exit' ? (
          <circle className="phone-notify-pulse" r="2.2">
            <animateMotion dur="0.7s" fill="freeze" path="M 8 8 C 28 28, 36 48, 40 72" />
          </circle>
        ) : null}
      </svg>

      <div className="phone-mock">
        <div className="phone-mock-notch" />
        <div className="phone-mock-screen">
          {note ? (
            <div className="phone-banner">
              <span className="phone-banner-app">NUMA</span>
              <strong>{note.text}</strong>
            </div>
          ) : (
            <div className="phone-idle">Parent</div>
          )}
        </div>
      </div>
    </div>
  )
}
