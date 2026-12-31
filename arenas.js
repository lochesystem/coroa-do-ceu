export const arenaNames = ['Baía da Coroa', 'Fiordes da Aurora', 'Caldeira Rubra']
export const arenaId = (i) => (Number.isInteger(i) && i > 0 && i < arenaNames.length ? i : 0)
export const side = 301,
  cell = 24
const fields = []
const smooth = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x))
const noise = new Float32Array(65536)
let seed = 191
for (let i = 0; i < noise.length; i++) {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
  noise[i] = seed / 2147483648 - 1
}
function n(x, y) {
  const u = Math.floor(x),
    v = Math.floor(y),
    k = (u + v * 256) & 65535
  const a = smooth(x - u),
    b = smooth(y - v)
  return (
    (noise[k] * (1 - a) + noise[(k + 1) & 65535] * a) * (1 - b) +
    (noise[(k + 256) & 65535] * (1 - a) + noise[(k + 257) & 65535] * a) * b
  )
}
export const vents = [
  [-1390, -1050, 1140, 1030],
  [1310, 590, 890, 735],
  [990, -1700, 650, 490],
  [-1170, 1500, 710, 470],
]
function elevation(id, x, z) {
  const r = Math.sqrt(x * x + z * z)
  if (r > 2840 || r < 280) return -60
  const w = n(x / 510, z / 510),
    u = n((x + z) / 324, (z - x) / 324),
    v = n(x / 106, z / 106),
    q = n(x / 49, z / 49)
  const rock = 80 * u + 47 * v + 18 * q
  let h = -120
  if (id === 1) {
    // Two jagged mountain chains with a serpentine inlet and two transverse cuts.
    const d = Math.abs(x - 355 * Math.sin(z / 575) - 130 * w - 68 * v)
    const split = Math.min(
      Math.abs(z + 640 + 210 * Math.cos(x / 465) + 105 * u),
      Math.abs(z - 1230 - 250 * Math.sin(x / 420) + 80 * v),
    )
    const ridge = smooth((d - 260) / 580) * smooth((split - 110) / 490) * smooth((2680 - d) / 900)
    h = (590 + 355 * w + 195 * u + 178 * (1 - Math.abs(v)) + rock) * ridge - 87
    h = Math.max(
      h,
      136 - 1.45 * Math.abs(d - 326 + 56 * u) + rock * 0.74 - 90 * Math.abs(w),
      260 - Math.abs(d - 2120 + u * 120) * 1.3 + rock,
    )
    // Broken ice shelves and outlying icebergs
    h = Math.max(h, 125 - 2.1 * Math.abs(d - 285 + 60 * w) + rock * 0.58 - 105 * smooth((split - 30) / 450))
  } else {
    for (const [a, b, width, peak] of vents) {
      const dx = x - a,
        dz = z - b
      const k = Math.sqrt(dx * dx + dz * dz) / width + 0.055 * u + 0.029 * v
      const cone = peak * (1.18 - 1.34 * k + 0.08 * w) - peak * 0.26 * (1 - smooth((k - 0.09) / 0.13))
      h = Math.max(h, cone + rock * 0.68)
    }
    const rim = Math.abs(r - 2220 - 238 * w - 96 * u)
    h = Math.max(
      h,
      375 - 1.5 * rim + rock + 160 * w - 650 * smooth((Math.cos(Math.atan2(x, z) * 5 + 0.65) + 0.12) * 1.2),
    )
  }
  // Keep a clear runway along all eight departure headings and open water under the crown.
  const nearest = (Math.round((Math.atan2(x, z) * 4) / Math.PI) * Math.PI) / 4
  const lane = Math.abs(x * Math.cos(nearest) - z * Math.sin(nearest))
  const apron = Math.max(
    smooth((r - 1630) / 650) * (1 - smooth((lane - 120) / 450)),
    0.83 * (1 - smooth((lane - 40) / 260)),
  )
  return Math.max(-95, (h + 65) * smooth((2840 - r) / 450) * smooth((r - 280) / 350) * (1 - apron) - 65)
}
export function terrainField(id) {
  if (!fields[id]) {
    const data = new Float32Array(side * side)
    for (let i = 0; i < data.length; i++)
      data[i] = elevation(id, (i % side) * cell - 3600, Math.floor(i / side) * cell - 3600)
    fields[id] = data
  }
  return fields[id]
}
export function altitude(id, x, z) {
  const a = terrainField(id)
  let u = (x + 3600) / cell,
    v = (z + 3600) / cell
  if (u < 0 || v < 0 || u >= side - 1 || v >= side - 1) return 0
  const i = Math.floor(u) + side * Math.floor(v)
  u %= 1
  v %= 1
  const h = a[i],
    b = a[i + 1],
    c = a[i + side],
    d = a[i + side + 1]
  return Math.max(0, u + v <= 1 ? h + (b - h) * u + (c - h) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v))
}
