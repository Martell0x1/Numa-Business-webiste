/**
 * Stylized human-eye Canvas renderer.
 * Architecture from NUMA.html eye(): algebraic lids, iris fibres, blink aperture.
 * Feminine curved lashes, natural hazel iris, soft waterline.
 * Draws ONLY eye + lids + lashes — no face, skin, or eyebrow.
 */

const NX = 80
const EX = Array.from({ length: NX }, (_, k) => -1 + (2 * k) / (NX - 1))

function createSeededRng(seed = 11) {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

function ease(x) {
  x = Math.max(0, Math.min(1, x))
  return x * x * (3 - 2 * x)
}

function makeFibres(rnd) {
  return Array.from({ length: 160 }, () => ({
    a: rnd() * Math.PI * 2,
    r0: rnd() * 0.3,
    r1: 0.5 + rnd() * 0.5,
    light: rnd() < 0.55,
  }))
}

function makeLashes(rnd) {
  const lashes = []
  const count = 38
  for (let i = 0; i < count; i++) {
    // Uneven spacing along the lid
    const u = (i + 0.15 + rnd() * 0.7) / count
    const t = Math.max(0.05, Math.min(0.95, u + (rnd() - 0.5) * 0.02))
    // Soft length ramp: shorter inner → longer outer wing
    const outer = Math.pow(Math.max(0, (t - 0.08) / 0.92), 1.2)
    const side = t < 0.5 ? -1 : 1
    lashes.push({
      t,
      side,
      lift: 0.078 + rnd() * 0.024 + outer * 0.07,
      // Mild near center, stronger wing at outer corners
      sweep: (0.022 + rnd() * 0.016 + outer * 0.13) * side,
      // Control-point placement along the stroke (smooth C, not J-hook)
      mid: 0.38 + rnd() * 0.22,
      rise: 0.42 + rnd() * 0.2,
      thick: 0.0044 + rnd() * 0.0028 + outer * 0.0022,
      alpha: 0.52 + rnd() * 0.34,
    })
  }
  return lashes
}

function makeLowerLashes(rnd) {
  return Array.from({ length: 14 }, (_, i) => {
    const t = 0.14 + (i / 13) * 0.72
    return {
      t,
      len: 0.032 + rnd() * 0.018,
      thick: 0.005 + rnd() * 0.0025,
      lean: (t - 0.5) * 0.15 + (rnd() - 0.5) * 0.06,
    }
  })
}

export function createEyeState() {
  const rnd = createSeededRng(11)
  return {
    fibres: makeFibres(rnd),
    lashes: makeLashes(rnd),
    lowerLashes: makeLowerLashes(rnd),
    up: new Float32Array(NX),
    low: new Float32Array(NX),
    upO: new Float32Array(NX),
    low0: new Float32Array(NX),
    gx: 0,
    gy: 0,
    blinkAt: -9,
    nextBlink: 1.8,
    openBias: 1,
    browRaise: 0,
    dilate: 1,
  }
}

function curve(g, ys, rev) {
  if (!rev) {
    g.moveTo(EX[0], ys[0])
    for (let k = 1; k < NX; k++) g.lineTo(EX[k], ys[k])
  } else {
    for (let k = NX - 1; k >= 0; k--) g.lineTo(EX[k], ys[k])
  }
}

function sampleLid(ys, x) {
  const t = ((x + 1) * 0.5) * (NX - 1)
  const i = Math.max(0, Math.min(NX - 2, Math.floor(t)))
  const f = t - i
  return ys[i] * (1 - f) + ys[i + 1] * f
}

function lidTangent(ys, x) {
  const d = 0.04
  const y0 = sampleLid(ys, x - d)
  const y1 = sampleLid(ys, x + d)
  return Math.atan2(y1 - y0, 2 * d)
}

/**
 * @param {CanvasRenderingContext2D} g
 * @param {{ width: number, height: number, dpr: number }} size
 * @param {ReturnType<typeof createEyeState>} state
 * @param {number} t seconds
 * @param {number} dt
 * @param {{ gx: number, gy: number, openBias: number, browRaise: number, dilate: number, forceBlink?: boolean }} params
 */
export function drawEye(g, size, state, t, dt, params) {
  const { width: W, height: H, dpr: S } = size
  g.setTransform(1, 0, 0, 1, 0, 0)
  g.clearRect(0, 0, W * S, H * S)

  const k = 1 - Math.exp(-Math.max(dt, 0.001) * 7)
  const kb = 1 - Math.exp(-Math.max(dt, 0.001) * 5)
  state.gx += (params.gx - state.gx) * k
  state.gy += (params.gy - state.gy) * k
  state.openBias += (params.openBias - state.openBias) * kb
  state.browRaise += (params.browRaise - state.browRaise) * kb
  state.dilate += (params.dilate - state.dilate) * kb

  if (params.forceBlink && t - state.blinkAt > 0.45) {
    state.blinkAt = t
    state.nextBlink = t + 2.4 + Math.random() * 3.6
  }

  const bp = (t - state.blinkAt) / 0.3
  let blinkOpen = 1
  if (bp >= 0 && bp <= 1) {
    blinkOpen = 1 - (bp < 0.4 ? ease(bp / 0.4) : 1 - ease((bp - 0.4) / 0.6))
  }

  const open = Math.max(0.02, Math.min(1.2, blinkOpen * state.openBias))
  const dil = state.dilate * (1 + 0.035 * Math.sin(t * 1.15))
  const Rp = 0.152 * dil
  const Ri = 0.395

  // Room above for tall firm lashes
  const sc = S * Math.min(W, H * 1.45) * 0.4
  g.setTransform(sc, 0, 0, -sc, (S * W) / 2, (S * H) * 0.6)

  const { up, low, upO, low0 } = state
  for (let i = 0; i < NX; i++) {
    const x = EX[i]
    const kk = Math.max(0, 1 - x * x)
    upO[i] = 0.5 * Math.pow(kk, 0.86) * (1 - 0.08 * x)
    low0[i] = -0.3 * Math.pow(kk, 0.92)
    low[i] = low0[i] + 0.085 * (1 - Math.min(open, 1)) * kk
    up[i] = low[i] + (upO[i] - low[i]) * Math.min(open, 1)
  }

  // Soft sand / forest ambient halo (matches light hero)
  g.save()
  g.scale(1, 0.52)
  const hg = g.createRadialGradient(0, 0, 0.05, 0, 0, 1.4)
  hg.addColorStop(0, 'rgba(217,181,141,0.28)')
  hg.addColorStop(0.45, 'rgba(33,76,50,0.08)')
  hg.addColorStop(1, 'rgba(33,76,50,0)')
  g.fillStyle = hg
  g.fillRect(-1.55, -1.55, 3.1, 3.1)
  g.restore()

  if (open < 0.995) {
    g.fillStyle = '#FAF9F6'
    g.beginPath()
    curve(g, upO, false)
    curve(g, up, true)
    g.closePath()
    g.fill()
    g.beginPath()
    curve(g, low, false)
    curve(g, low0, true)
    g.closePath()
    g.fill()
  }

  g.save()
  g.beginPath()
  curve(g, up, false)
  curve(g, low, true)
  g.closePath()
  g.clip()

  // Ivory sclera
  const sg = g.createLinearGradient(-1, 0, 1, 0)
  sg.addColorStop(0, '#bca8a0')
  sg.addColorStop(0.16, '#e4ddd6')
  sg.addColorStop(0.5, '#f8f5f0')
  sg.addColorStop(0.84, '#e4ddd6')
  sg.addColorStop(1, '#bca8a0')
  g.fillStyle = sg
  g.fillRect(-1.2, -0.8, 2.4, 1.6)

  g.save()
  g.scale(1, 0.6)
  const sph = g.createRadialGradient(0.05, 0.05, 0.35, 0, 0, 1.18)
  sph.addColorStop(0, 'rgba(0,0,0,0)')
  sph.addColorStop(0.65, 'rgba(50,35,40,0.06)')
  sph.addColorStop(1, 'rgba(18,10,14,0.48)')
  g.fillStyle = sph
  g.fillRect(-1.3, -1.3, 2.6, 2.6)
  g.restore()

  // Tiny tear-duct blush (anatomical hint, not face)
  const tear = g.createRadialGradient(-0.78, 0.02, 0, -0.78, 0.02, 0.14)
  tear.addColorStop(0, 'rgba(210,140,140,0.22)')
  tear.addColorStop(1, 'rgba(210,140,140,0)')
  g.fillStyle = tear
  g.fillRect(-0.95, -0.15, 0.35, 0.3)

  const ix = 0.34 * state.gx
  // Stronger vertical travel so top / top-left alerts get a clear look-up
  const iy = 0.24 * state.gy
  g.save()
  g.translate(ix, iy)
  g.scale(1 - 0.09 * Math.abs(state.gx), 1 - 0.04 * Math.abs(state.gy))

  // Warm hazel / soft green iris
  const ig = g.createRadialGradient(-0.04, 0.05, Rp * 0.7, 0, 0, Ri)
  ig.addColorStop(0, '#2c1a0e')
  ig.addColorStop(0.1, '#7a4a22')
  ig.addColorStop(0.24, '#c49a45')
  ig.addColorStop(0.4, '#8a9a55')
  ig.addColorStop(0.58, '#4f7a58')
  ig.addColorStop(0.74, '#2f5a55')
  ig.addColorStop(0.9, '#1a3a40')
  ig.addColorStop(1, '#0a181c')
  g.fillStyle = ig
  g.beginPath()
  g.arc(0, 0, Ri, 0, Math.PI * 2)
  g.fill()

  g.lineWidth = 0.0036
  for (const light of [true, false]) {
    g.beginPath()
    for (const f of state.fibres) {
      if (f.light !== light) continue
      const r0 = Rp + (Ri - Rp) * f.r0
      const r1 = Rp + (Ri - Rp) * f.r1
      const c = Math.cos(f.a)
      const s = Math.sin(f.a)
      g.moveTo(c * r0, s * r0)
      g.lineTo(c * r1, s * r1)
    }
    g.strokeStyle = light ? 'rgba(255,228,170,0.3)' : 'rgba(8,22,28,0.34)'
    g.stroke()
  }

  g.strokeStyle = 'rgba(200,150,70,0.3)'
  g.lineWidth = 0.015
  g.beginPath()
  g.arc(0, 0, Rp + (Ri - Rp) * 0.3, 0, Math.PI * 2)
  g.stroke()

  g.strokeStyle = 'rgba(6,18,22,0.6)'
  g.lineWidth = 0.02
  g.beginPath()
  g.arc(0, 0, Ri - 0.008, 0, Math.PI * 2)
  g.stroke()

  const pg = g.createRadialGradient(0, 0, 0, 0, 0, Rp + 0.014)
  const pe = Math.max(0.01, (Rp - 0.01) / (Rp + 0.014))
  pg.addColorStop(0, '#000')
  pg.addColorStop(pe, '#040206')
  pg.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = pg
  g.beginPath()
  g.arc(0, 0, Rp + 0.014, 0, Math.PI * 2)
  g.fill()

  g.restore() // iris

  // Upper lid cast shadow
  const us = g.createLinearGradient(0, 0.5, 0, 0.06)
  us.addColorStop(0, 'rgba(0,0,0,0.58)')
  us.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = us
  g.fillRect(-1.15, 0.04, 2.3, 0.5)

  // Wet waterline along lower lid
  g.strokeStyle = 'rgba(255,255,255,0.28)'
  g.lineWidth = 0.01
  g.beginPath()
  curve(g, low, false)
  g.stroke()

  // Specular highlights
  const hx = -0.15 + 0.18 * ix
  const hy = 0.15 + iy * 0.45
  const bl = g.createRadialGradient(hx, hy, 0, hx, hy, 0.14)
  bl.addColorStop(0, 'rgba(255,255,255,0.35)')
  bl.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = bl
  g.fillRect(hx - 0.18, hy - 0.18, 0.36, 0.36)

  g.fillStyle = 'rgba(255,255,255,0.93)'
  g.beginPath()
  g.ellipse(hx, hy, 0.052, 0.036, -0.4, 0, Math.PI * 2)
  g.fill()

  g.fillStyle = 'rgba(255,255,255,0.5)'
  g.beginPath()
  g.arc(0.17 + 0.16 * ix, -0.11 + iy * 0.4, 0.02, 0, Math.PI * 2)
  g.fill()

  g.restore() // clip

  // Lid outlines
  g.lineJoin = 'round'
  g.lineCap = 'round'
  g.strokeStyle = 'rgba(0,6,12,0.48)'
  g.lineWidth = 0.065
  g.beginPath()
  curve(g, up, false)
  g.stroke()

  g.strokeStyle = 'rgba(0,6,12,0.78)'
  g.lineWidth = 0.026
  g.beginPath()
  curve(g, up, false)
  g.stroke()
  g.beginPath()
  curve(g, low, false)
  g.stroke()

  // Soft forest rim
  g.save()
  g.shadowColor = 'rgba(33,76,50,0.18)'
  g.shadowBlur = 4 * S
  g.strokeStyle = 'rgba(33,76,50,0.22)'
  g.lineWidth = 0.006
  g.beginPath()
  curve(g, up, false)
  g.stroke()
  g.beginPath()
  curve(g, low, false)
  g.stroke()
  g.restore()

  if (open > 0.12) {
    drawUpperLashes(g, state, up, open)
    drawLowerLashes(g, state, low, open)
  }
}

function drawUpperLashes(g, state, up, open) {
  g.save()
  g.lineCap = 'round'
  g.lineJoin = 'round'
  const opacity = Math.min(1, open * 1.15)

  // Soft natural lash-line
  g.strokeStyle = `rgba(48,32,24,${0.38 * opacity})`
  g.lineWidth = 0.01
  g.beginPath()
  curve(g, up, false)
  g.stroke()

  for (const l of state.lashes) {
    const x0 = -0.92 + l.t * 1.84
    const y0 = sampleLid(up, x0)
    const tang = lidTangent(up, x0)
    const openK = 0.85 + 0.15 * open

    const lift = l.lift * openK
    const sweep = l.sweep * openK
    const x = x0 + Math.cos(tang) * 0.002
    const y = y0 + 0.004

    // Smooth C-curve: control stays between root and tip (no overshoot hook)
    const cx = x + sweep * l.mid
    const cy = y + lift * l.rise
    const x2 = x + sweep
    const y2 = y + lift

    const a = l.alpha * opacity

    g.strokeStyle = `rgba(36,24,16,${a})`
    g.lineWidth = l.thick
    g.beginPath()
    g.moveTo(x, y)
    g.quadraticCurveTo(cx, cy, x2, y2)
    g.stroke()
  }
  g.restore()
}

function drawLowerLashes(g, state, low, open) {
  g.save()
  g.lineCap = 'round'
  const opacity = Math.min(1, open * 1.1) * 0.65
  for (const l of state.lowerLashes) {
    const x = -0.7 + l.t * 1.4
    const y = sampleLid(low, x)
    const tang = lidTangent(low, x)
    // Firm downward strokes with slight fan
    const ang = tang * 0.2 - Math.PI * 0.5 + l.lean
    const len = l.len * open
    g.strokeStyle = `rgba(28,18,12,${opacity})`
    g.lineWidth = l.thick
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len)
    g.stroke()
  }
  g.restore()
}

export function maybeScheduleBlink(state, t) {
  if (t > state.nextBlink) {
    state.blinkAt = t
    state.nextBlink = t + 2.2 + Math.random() * 3.8
  }
}
