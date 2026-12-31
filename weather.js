// World metres and match seconds. No wall clock, local RNG or render state.
const { sin, cos, abs, min, max } = Math
export function smooth(a, b, x) {
  const u = min(1, max(0, (x - a) / (b - a)))
  return u * u * (3 - 2 * u)
}
// x, y, z, horizontal radius, vertical radius, marine haze
export const banks = [
  [-330, 64, 1650, 520, 75, 1],
  [690, 96, 1730, 510, 90, 1],
  [-850, 172, 570, 625, 115, 1],
  [-980, 56, -1440, 710, 94, 1],
  [1140, 85, -430, 840, 110, 1],
  [230, 55, -2330, 660, 78, 1],
  [-1410, 82, 1960, 530, 110, 1],
  [1850, 135, 1250, 710, 135, 1],
  [-965, 395, 1470, 560, 155, 0],
  [915, 510, 1010, 665, 188, 0],
  [-170, 620, -855, 615, 199, 0],
  [1530, 350, -1380, 645, 166, 0],
  [-1410, 560, -300, 720, 220, 0],
  [460, 730, 2170, 505, 159, 0],
  [-1580, 380, -1900, 760, 180, 0],
  [2120, 560, 130, 790, 236, 0],
]
for (let i = 0; i < 32; i++) {
  const a = i * 2.39996,
    r = 490 + Math.sqrt(i / 32) * 2800
  banks.push([
    cos(a) * r,
    1060 + sin(i * 3.4) * 150 + cos(i) * 103,
    sin(a) * r,
    588 + 147 * sin(i * 1.87),
    200 + 45 * cos(i),
    0,
  ])
}
export function weather(t, arena = 0) {
  const phase = t * 0.022 + arena * 1.8
  return {
    x: 310 * sin(phase),
    z: 180 * sin(0.79 * phase + 0.36),
    strength: 0.68 + 0.29 * sin(phase * 1.45 - 0.6) + 0.03 * cos(phase * 4),
    dx: 6.82 * cos(phase),
    dz: 3.1284 * cos(0.79 * phase + 0.36),
  }
}
// Visibility is shared by the renderer, targeting and bots. Turbulence still
// samples the original air mass, independent of optical attenuation.
export function density(p, w, optical = true) {
  let sum = 0
  const x = p.x - w.x,
    z = p.z - w.z
  for (let i = 0; i < banks.length; i++) {
    const a = banks[i],
      dy = (p.y - a[1]) / a[4]
    if (abs(dy) >= 1) continue
    const dx = (x - a[0]) / a[3],
      dz = (z - a[2]) / a[3]
    const q = 1 - dx * dx - dz * dz - dy * dy
    if (q > 0) {
      const weight = optical ? (a[5] ? 0.15 : 0.82 + 0.18 * q * q) : (a[5] ? 0.62 : 1)
      sum += q * q * weight
    }
  }
  return min(1, sum * (0.65 + 0.5 * w.strength))
}
export function obscured(p, b, t, arena) {
  const dx = b.x - p.x,
    dy = b.y - p.y,
    dz = b.z - p.z
  const d = Math.sqrt(dx * dx + dy * dy + dz * dz)
  if (d < 170) return false
  const w = weather(t, arena),
    n = Math.ceil(d / 95)
  let optical = 0
  for (let i = 0; i < n; i++) {
    const f = (i + 0.5) / n
    optical += density({ x: p.x + dx * f, y: p.y + dy * f, z: p.z + dz * f }, w)
    if (optical * d > 170 * n) return true
  }
  return false
}
// Air-relative velocity stays in aero.js. The ground track adds the moving air mass.
export function wind(p, t, arena, terrain) {
  const w = weather(t, arena)
  const h = terrain(p.x, p.z, arena),
    agl = p.y - h
  const shear = 0.28 + 0.72 * smooth(12, 1100, p.y)
  const gust = sin(0.76 * t + p.z * 0.006 + p.x * 0.003) * cos(0.32 * t - 0.009 * p.y)
  const f = shear * (0.68 + 0.64 * w.strength)
  const wx = w.dx * f,
    wz = w.dz * f
  const slope = (h - terrain(p.x - wx * 14, p.z - wz * 14, arena)) / 14
  const lift = min(3, max(0, slope)) * (1 - smooth(50, 405, agl))
  const buffet = ([1, 0.77, 0.43, 0.84, 0.37][p.j] || 1) * (density(p, w, false) * 2.5 + (p.wake || 0) * 4.2)
  const launch = smooth(2, 7, p.age) * (p.tookControl || p.bot ? 1 : 0.16 + 0.84 * smooth(18, 23, p.age))
  const gain = launch * smooth(2, 42, agl)
  p.wx = gain * (wx + 2 * gust + buffet * sin(t * 4.8 + p.z * 0.026))
  p.wz = gain * (wz + gust)
  p.wy = gain * (lift + buffet * cos(t * 5.5 + p.x * 0.031) + 0.38 * gust)
}
export function wakeStrength(p, leaders) {
  let strength = 0
  for (const a of leaders) {
    if (a.i === p.i) continue
    const x = a.x - p.x,
      y = a.y - p.y,
      z = a.z - p.z
    const along = x * a.f.x + y * a.f.y + z * a.f.z
    if (along < 6 || along > 205) continue
    const radial = Math.sqrt(max(0, x * x + y * y + z * z - along * along))
    strength = max(
      strength,
      smooth(6, 26, along) * (1 - smooth(65, 205, along)) * (1 - smooth(6, 15 + along * 0.09, radial)),
    )
  }
  return strength
}
