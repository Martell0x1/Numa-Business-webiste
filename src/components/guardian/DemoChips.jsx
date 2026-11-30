import { DEMO_SCENARIOS } from './insights'
import './DemoChips.css'

export default function DemoChips({
  onTrigger,
  onResume,
  activeScenario,
  demoPaused,
}) {
  return (
    <div className="demo-chips" aria-label="Try insight scenarios">
      <span className="demo-chips-label">Try it</span>
      <div className="demo-chips-row">
        {DEMO_SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={[
              'demo-chip',
              activeScenario === s.id ? 'is-active' : '',
              s.insight.level === 'danger' ? 'is-danger' : '',
            ].join(' ')}
            onClick={() => onTrigger(s.id)}
          >
            {s.label}
          </button>
        ))}
        {demoPaused ? (
          <button type="button" className="demo-chip demo-chip--resume" onClick={onResume}>
            Resume auto
          </button>
        ) : null}
      </div>
    </div>
  )
}
