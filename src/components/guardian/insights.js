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
