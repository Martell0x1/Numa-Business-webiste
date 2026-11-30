export const INSIGHTS = [
  { text: 'Heartbeat is normal', source: 'Wearable IoT', level: 'normal', icon: 'heart' },
  { text: 'Body temperature is elevated', source: 'Sensor analytics', level: 'warning', icon: 'thermometer' },
  { text: 'Baby rolled onto their side', source: 'Computer vision', level: 'warning', icon: 'roll' },
  { text: 'Sleep position looks safe', source: 'Computer vision', level: 'normal', icon: 'moon' },
  { text: 'Room humidity is stable', source: 'Environmental IoT', level: 'normal', icon: 'droplet' },
  { text: 'Cry pattern suggests hunger', source: 'Edge AI audio', level: 'warning', icon: 'audio' },
  { text: 'Oxygen signal needs attention', source: 'Wearable IoT', level: 'danger', icon: 'lungs' },
  { text: 'Movement settled into rest', source: 'Vision + motion', level: 'normal', icon: 'activity' },
  { text: 'Nursery temperature is high', source: 'Environmental IoT', level: 'warning', icon: 'thermometer' },
  { text: 'Unusual stillness detected', source: 'AI pattern analysis', level: 'danger', icon: 'stillness' },
  { text: 'Breathing rhythm is steady', source: 'Sensor analytics', level: 'normal', icon: 'lungs' },
  { text: 'Face briefly obscured from camera', source: 'Computer vision', level: 'warning', icon: 'camera' },
]

/** Sensing nodes around the eye — pulse origin for each insight source */
export const SENSOR_NODES = [
  {
    id: 'wearable',
    label: 'Wearable',
    gx: -0.92,
    gy: 0.12,
    // SVG line from node toward eye center (viewBox 0 0 100 100)
    x: 8,
    y: 42,
  },
  {
    id: 'camera',
    label: 'Camera',
    gx: 0.05,
    gy: 0.95,
    x: 50,
    y: 6,
  },
  {
    id: 'audio',
    label: 'Audio',
    gx: 0.92,
    gy: 0.1,
    x: 92,
    y: 42,
  },
  {
    id: 'room',
    label: 'Room',
    gx: 0.05,
    gy: -0.75,
    x: 50,
    y: 94,
  },
]

const SOURCE_TO_NODE = {
  'Wearable IoT': 'wearable',
  'Sensor analytics': 'wearable',
  'Computer vision': 'camera',
  'Vision + motion': 'camera',
  'AI pattern analysis': 'camera',
  'Edge AI audio': 'audio',
  'Environmental IoT': 'room',
}

export function nodeIdFromSource(source) {
  return SOURCE_TO_NODE[source] || 'camera'
}

export function nodeById(id) {
  return SENSOR_NODES.find((n) => n.id === id) || SENSOR_NODES[1]
}

/** Try-it demo scenarios for live presentations */
export const DEMO_SCENARIOS = [
  {
    id: 'cry',
    label: 'Cry',
    insight: {
      text: 'Cry pattern suggests hunger',
      source: 'Edge AI audio',
      level: 'warning',
      icon: 'audio',
    },
  },
  {
    id: 'rolled',
    label: 'Rolled over',
    insight: {
      text: 'Baby rolled onto their side',
      source: 'Computer vision',
      level: 'warning',
      icon: 'roll',
    },
  },
  {
    id: 'hot',
    label: 'Room too hot',
    insight: {
      text: 'Nursery temperature is high',
      source: 'Environmental IoT',
      level: 'warning',
      icon: 'thermometer',
    },
  },
  {
    id: 'oxygen',
    label: 'Oxygen alert',
    insight: {
      text: 'Oxygen signal needs attention',
      source: 'Wearable IoT',
      level: 'danger',
      icon: 'lungs',
    },
  },
]

/** Gaze targets in eye space [-1,1] + CSS slot id for notifications */
export const SLOTS = [
  { id: 'top', gx: 0, gy: 1 },
  { id: 'top-right', gx: 0.78, gy: 0.72 },
  { id: 'right', gx: 0.95, gy: 0.05 },
  { id: 'bottom-right', gx: 0.7, gy: -0.55 },
  { id: 'bottom-left', gx: -0.7, gy: -0.55 },
  { id: 'left', gx: -0.95, gy: 0.05 },
  { id: 'top-left', gx: -0.85, gy: 0.9 },
]

export const LEVEL_LABEL = {
  normal: 'Normal',
  warning: 'Caution',
  danger: 'Alert',
}

export function modeForLevel(level) {
  if (level === 'normal') return 'success'
  if (level === 'danger') return 'critical'
  return 'warning'
}

export function pickNext(prevIndex, length) {
  if (length <= 1) return 0
  let next = Math.floor(Math.random() * length)
  while (next === prevIndex) next = Math.floor(Math.random() * length)
  return next
}

/** Slot near the sensing node so the card appears where the eye is looking */
export function slotNearNode(nodeId) {
  const map = {
    wearable: 'left',
    camera: 'top',
    audio: 'right',
    room: 'bottom-right',
  }
  const id = map[nodeId] || 'top-right'
  return SLOTS.find((s) => s.id === id) || SLOTS[1]
}

export function vitalsForInsight(insight, prev) {
  const base = prev || { hr: 118, temp: 36.8, humidity: 48 }
  const next = { ...base }
  if (!insight) return next

  if (insight.icon === 'heart' || insight.source === 'Wearable IoT') {
    next.hr = insight.level === 'danger' ? 92 : insight.level === 'warning' ? 132 : 116 + Math.round(Math.random() * 6)
  }
  if (insight.icon === 'thermometer' || insight.text.toLowerCase().includes('temperature')) {
    next.temp = insight.level === 'normal' ? 36.7 : 37.4 + Math.random() * 0.5
    next.temp = Math.round(next.temp * 10) / 10
  }
  if (insight.source === 'Environmental IoT' || insight.icon === 'droplet') {
    next.humidity = insight.level === 'warning' ? 62 + Math.round(Math.random() * 6) : 44 + Math.round(Math.random() * 8)
  }
  if (insight.icon === 'audio') {
    next.hr = 128 + Math.round(Math.random() * 8)
  }
  if (insight.level === 'danger') {
    next.hr = Math.min(next.hr, 98)
  }
  return next
}

export function pushSpark(series, value, max = 16) {
  const next = series.concat(value)
  return next.length > max ? next.slice(next.length - max) : next
}
