import { LEVEL_LABEL } from './insights'
import './AlertNotification.css'

function InsightIcon({ type }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  switch (type) {
    case 'heart':
      return (
        <svg {...common}>
          <path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20z" />
        </svg>
      )
    case 'thermometer':
      return (
        <svg {...common}>
          <path d="M10 14.5V5.8a2 2 0 1 1 4 0v8.7a3 3 0 1 1-4 0z" />
          <path d="M12 17.5v.01" />
        </svg>
      )
    case 'roll':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="7" />
          <path d="M12 8v4l2.5 2" />
        </svg>
      )
    case 'moon':
      return (
        <svg {...common}>
          <path d="M16.5 14.5A6.5 6.5 0 0 1 9.2 7.2 6.8 6.8 0 1 0 16.5 14.5z" />
        </svg>
      )
    case 'droplet':
      return (
        <svg {...common}>
          <path d="M12 3s6 6.2 6 10.2a6 6 0 1 1-12 0C6 9.2 12 3 12 3z" />
        </svg>
      )
    case 'audio':
      return (
        <svg {...common}>
          <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />
        </svg>
      )
    case 'lungs':
      return (
        <svg {...common}>
          <path d="M12 8v8" />
          <path d="M12 10c-2-.8-5-1-6.5 1.2S4 18 7 18c2 0 3.2-2 5-2s3 2 5 2c3 0 3-4.5 1.5-6.8S14 9.2 12 10z" />
        </svg>
      )
    case 'activity':
      return (
        <svg {...common}>
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </svg>
      )
    case 'stillness':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="7" />
          <path d="M9 12h6" />
        </svg>
      )
    case 'camera':
      return (
        <svg {...common}>
          <path d="M4 8h3l1.5-2h7L17 8h3v10H4z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="7" />
          <path d="M12 9v3.5" />
          <path d="M12 16.2v.2" />
        </svg>
      )
  }
}

export default function AlertNotification({ toast }) {
  if (!toast) return null

  const { insight, slot, phase, id } = toast

  return (
    <div
      key={id}
      className={[
        'alert-note',
        `alert-note--${slot}`,
        `alert-note--${insight.level}`,
        `is-${phase}`,
      ].join(' ')}
      role="status"
      aria-live="polite"
    >
      <span className="alert-note-icon" aria-hidden="true">
        <InsightIcon type={insight.icon} />
      </span>
      <span className="alert-note-copy">
        <span className="alert-note-meta">
          <span className="alert-note-level">{LEVEL_LABEL[insight.level]}</span>
          <span className="alert-note-source">{insight.source}</span>
        </span>
        <strong>{insight.text}</strong>
      </span>
    </div>
  )
}
