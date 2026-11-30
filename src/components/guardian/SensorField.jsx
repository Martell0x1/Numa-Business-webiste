import { SENSOR_NODES } from './insights'
import './SensorField.css'

/**
 * Wearable / Camera / Audio / Room nodes with signal lines into the eye.
 * A pulse travels along the active node's path when an alert fires.
 */
export default function SensorField({ pulse, reducedMotion = false }) {
  const activeId = pulse?.nodeId
  const pulseKey = pulse?.key

  return (
    <div className="sensor-field" aria-hidden="true">
      <svg className="sensor-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {SENSOR_NODES.map((node) => {
          const active = activeId === node.id
          return (
            <g key={node.id} className={active ? 'is-active' : ''}>
              <line
                className="sensor-line"
                x1={node.x}
                y1={node.y}
                x2="50"
                y2="50"
              />
              {active && !reducedMotion ? (
                <circle
                  key={pulseKey}
                  className="sensor-pulse"
                  r="1.4"
                >
                  <animateMotion
                    dur="0.72s"
                    fill="freeze"
                    path={`M ${node.x},${node.y} L 50,50`}
                  />
                </circle>
              ) : null}
            </g>
          )
        })}
      </svg>

      {SENSOR_NODES.map((node) => (
        <div
          key={node.id}
          className={[
            'sensor-node',
            `sensor-node--${node.id}`,
            activeId === node.id ? 'is-active' : '',
          ].join(' ')}
        >
          <span className="sensor-node-dot" />
          <span className="sensor-node-label">{node.label}</span>
        </div>
      ))}
    </div>
  )
}
