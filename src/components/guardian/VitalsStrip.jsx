import './VitalsStrip.css'

function Sparkline({ values, color }) {
  if (!values?.length) return null
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = Math.max(max - min, 0.001)
  const w = 64
  const h = 18
  const pts = values
    .map((v, i) => {
      const x = (i / Math.max(values.length - 1, 1)) * w
      const y = h - ((v - min) / span) * (h - 2) - 1
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg className="vital-spark" viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={pts}
      />
    </svg>
  )
}

export default function VitalsStrip({ vitals }) {
  return (
    <div className="vitals-strip" aria-label="Simulated demo vitals">
      <div className="vitals-label">Simulated demo</div>
      <div className="vitals-grid">
        <div className="vital">
          <span className="vital-name">Heart rate</span>
          <strong className="vital-value">
            {Math.round(vitals.hr)}
            <span> bpm</span>
          </strong>
          <Sparkline values={vitals.hrSeries} color="#3f6b4e" />
        </div>
        <div className="vital">
          <span className="vital-name">Temperature</span>
          <strong className="vital-value">
            {vitals.temp.toFixed(1)}
            <span> °C</span>
          </strong>
          <Sparkline values={vitals.tempSeries} color="#c48a3a" />
        </div>
        <div className="vital">
          <span className="vital-name">Humidity</span>
          <strong className="vital-value">
            {Math.round(vitals.humidity)}
            <span> %</span>
          </strong>
          <Sparkline values={vitals.humiditySeries} color="#6a8f9a" />
        </div>
      </div>
    </div>
  )
}
