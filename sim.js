import { allied, alive, range, radius, resolve } from './battle.js'
import { wind, wakeStrength, obscured } from './weather.js'
import { topSpeed, advanceAir, motion, storeVelocity } from './aero.js'
import { arenaId, altitude } from './arenas.js'
import { fleetAt } from './patrol.js'
import { Vector3 as V, Quaternion, Euler } from 'three'
export const jets = ['Andorinha', 'Falcão', 'Condor', 'Arraia', 'Martelo'],
  tailNumbers = ['01','02','03','04','07'],
  hp = [85, 95, 130, 105, 165],
  max = jets.map(() => topSpeed),
  roll = [155, 115, 85, 125, 75],
  items = ['Míssil', 'Escudo', 'Impulso', 'Reparo', 'Flares'],
  colors = [0x1f83dd, 0xf7462a, 0xffb720, 0x00c2aa, 0xffa915],
  names = ['Vega', 'Falésia', 'Brisa', 'Ícaro', 'Lua', 'Raio', 'Nimbo', 'Trovão']
const tactical = [215, 255, 185, 220, 180]
export const shotSpeed = (speed, missile = false) => (missile ? 650 : 900) + Math.max(0, speed - 220)
export const clamp = (x, l = -1, h = 1) => Math.max(l, Math.min(h, x)),
  tau = Math.PI * 2,
  wrap = (x) => Math.atan2(Math.sin(x), Math.cos(x)),
  rot = (p) =>
    p.q
      ? new Quaternion().fromArray(p.q).normalize()
      : new Quaternion().setFromEuler(new Euler(p.pitch, p.yaw, p.bank, 'YXZ')),
  vec = (p) => new V(p.x, p.y, p.z),
  dir = (p) => new V(0, 0, -1).applyQuaternion(rot(p)),
  groundVelocity = (p) =>
    (motion(p) ?? dir(p).multiplyScalar(p.speed)).add(new V(p.wx || 0, p.wy || 0, p.wz || 0)),
  track = (p) => (p.speed ? groundVelocity(p).normalize() : dir(p)),
  dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
export const spawn = (i) => ({
  x: 3200 * Math.sin((i * tau) / 8),
  z: 3200 * Math.cos((i * tau) / 8),
  y: 124,
  yaw: (i * tau) / 8,
})
export function rand(n) {
  return () => (n = (Math.imul(1664525, n) + 1013904223) >>> 0) / 4294967296
}
const r = rand(32)
export const peaks = [
  [-1400, -500, 870, 580],
  [-1550, 450, 700, 600],
  [-2200, 50, 880, 720],
  [-710, -1800, 660, 690],
  [680, -1700, 580, 520],
  [1180, 1430, 620, 450],
  [-900, 1980, 600, 350],
  [2350, -880, 480, 260],
  [1800, 420, 670, 120],
  [-250, 0, 200, 345],
  [250, 0, 200, 345],
]
// The server and the renderer use the same triangulation (NE–SW diagonal).
export const cells = 450,
  spacing = 16,
  stride = cells + 1,
  heights = new Float32Array(stride ** 2)
const noise = rand(4291),
  table = Float32Array.from({ length: 65536 }, () => noise() * 2 - 1)
function field(x, z) {
  let a = Math.floor(x),
    b = Math.floor(z),
    u = x - a,
    v = z - b
  u *= u * (3 - 2 * u)
  v *= v * (3 - 2 * v)
  let f = (i, j) => table[(i & 255) + ((j & 255) << 8)]
  return (1 - v) * (f(a, b) * (1 - u) + f(a + 1, b) * u) + v * (f(a, b + 1) * (1 - u) + f(a + 1, b + 1) * u)
}
function ease(u) {
  u = clamp(u, 0, 1)
  return u * u * (3 - 2 * u)
}
for (let i = 0; i < heights.length; i++) {
  let x = (i % stride) * spacing - 3600,
    z = Math.floor(i / stride) * spacing - 3600
  let h = -38,
    warp = field(x / 168, z / 168),
    fine = field(x / 55, z / 55),
    ridge = Math.abs(field(x / 104 + warp * 0.45, z / 192))
  const fold = field(z / 242, x / 273)
  const rib = 1 - Math.abs(field(x / 119 + fold * 0.71, z / 142 + warp * 0.86))
  for (let [a, b, w, y] of peaks) {
    let u = ((x - a) ** 2 + (z - b) ** 2) / w ** 2
    if (u < 1.5) {
      if (y >= 350) {
        // Warp ridgelines at several scales. Asymmetric shoulders and gullies below the summit.
        const r = Math.sqrt(u) + 0.135 * warp + 0.074 * fold + 0.033 * fine
        const toe = ease((1.05 - r) / 0.48),
          summit = ease((0.86 - r) / 0.83)
        const ravine = 1 - rib * rib
        h = Math.max(
          h,
          y *
            (toe * (0.42 + 0.12 * fold + 0.068 * warp + 0.044 * fine - 0.17 * ravine) +
              summit * (0.66 - 0.22 * ridge)) -
            36 +
            18 * warp,
        )
        continue
      }
      let d = Math.max(0, u + 0.12 * warp + 0.05 * fine + (y === 345 ? 0.24 * fold + 0.13 * ridge : 0))
      let peak = 1 - d ** 1.72
      h = Math.max(h, y * (peak + 0.16 * warp - 0.19 * ridge + 0.05 * fine) - 12)
    }
  }
  if (z < -800) h = Math.min(h, (Math.abs(x - 170 * Math.sin(z / 260)) - 115) * 3)
  let lane = Math.min(Math.abs(x), Math.abs(z), Math.abs(Math.abs(x) - Math.abs(z)) * 0.707)
  if (x * x + z * z > 420000 && h > 45) {
    const old = 45 + Math.max(0, lane - 69) * 2.65
    if (x > 1100 && z > 0 && z < 1000 && x > z + 450) h = Math.min(h, old)
    else h = 45 + (h - 45) * ease((lane - 54) / (260 + warp * 85 + fold * 42))
  }
  heights[i] = Math.max(-38, h)
}
// Round the sharpest ridge samples without flattening the coastline or runway corridors.
for (let pass = 0; pass < 2; pass++) {
  const orig = heights.slice()
  for (let i = stride + 1; i < orig.length - stride - 1; i++) {
    const f = ease((orig[i] - 90) / 120)
    if (!f) continue
    const h = (orig[i - stride] + orig[i + stride] + orig[i - 1] + orig[i + 1]) * 0.25
    heights[i] += (h - orig[i]) * f * 0.72
  }
}
// Short downhill water paths carry sediment, depositing it where the slope softens.
for (let n = 0; n < 35000; n++) {
  let i = Math.floor(noise() * heights.length),
    load = 0
  for (let k = 0; k < 32 && heights[i] > 12; k++) {
    let low = i
    for (let d of [-1, 1, stride, -stride, stride + 1, stride - 1, 1 - stride, -stride - 1])
      if (heights[i + d] < heights[low]) low = i + d
    let delta = clamp(((heights[i] - heights[low]) * 0.19 - load) * 0.33, -2, 2.8)
    heights[i] -= delta
    load += delta
    if (low === i) break
    i = low
  }
}
export function ground(x, z, arena = 0) {
  if (arena) return altitude(arena, x, z)
  let u = (x + 3600) / spacing,
    v = (z + 3600) / spacing
  if (u < 0 || v < 0 || u >= cells || v >= cells) return 0
  let i = Math.floor(u) + stride * Math.floor(v)
  u %= 1
  v %= 1
  const a = heights[i],
    b = heights[i + 1],
    c = heights[i + stride],
    d = heights[i + stride + 1]
  return Math.max(0, u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v))
}
export let blocks = []
for (let i = 0; i < 9; i++)
  for (let j = 0; j < 9; j++) {
    let x = 1370 + i * 104,
      z = 24 + j * 112,
      y = ground(x, z)
    if (y > 35 && i !== 4 && j !== 4 && z > 105) blocks.push([x, z, 25 + r() * 14, y + 60 + r() ** 2 * 420])
  }
export const ships = Array.from({ length: 6 }, (_, k) => [
  (-1) ** k * (230 + 173 * k),
  1910 + 97 * k,
  0.21 * k,
])
export const forest = []
const patches = new Map(),
  prng = rand(725)
for (let i = 0; i < heights.length; i++) {
  let h = heights[i],
    x = (i % stride) * spacing - 3600,
    z = Math.floor(i / stride) * spacing - 3600
  if (
    h > 20 &&
    h < 520 &&
    Math.abs(h - ground(x + 11, z + 9)) < 9 &&
    Math.abs(h - ground(x - 9, z + 11)) < 10 &&
    prng() < 0.53 &&
    !(x > 1300 && z > 80 && x < 2360 && z < 990)
  ) {
    let size = 6 + prng() * 9
    for (let j = 0; j < 2; j++) {
      let u = x + prng() * 18 - 9,
        v = z + prng() * 18 - 9,
        y = ground(u, v)
      if (y < 12 || Math.abs(y - h) > 10) continue
      let tree = [u, y + size * 0.44, v, size, i]
      forest.push(tree)
      for (let a = Math.floor((u - size) / 32); a <= Math.floor((u + size) / 32); a++)
        for (let b = Math.floor((v - size) / 32); b <= Math.floor((v + size) / 32); b++) {
          const key = a * 512 + b
          if (!patches.has(key)) patches.set(key, [])
          patches.get(key).push(tree)
        }
    }
  }
}
export const archHeights = Array.from(
  { length: 49 },
  (_, i) =>
    297 +
    21 * Math.cos(i * 0.287) +
    11 * Math.sin(i * 0.64) +
    5 * Math.sin(1.53 * i) +
    27 * Math.abs(i / 24 - 1),
)
function archTop(x) {
  const f = (x + 252) / 10.5,
    i = Math.floor(f)
  return archHeights[i] + (archHeights[i + 1] - archHeights[i]) * (f - i)
}
export function solid(p, fleet = ships, arena = 0) {
  const { x, y, z } = p,
    ax = Math.abs(x),
    az = Math.abs(z - 1650)
  if (arena) {
    if (y <= ground(x, z, arena)) return true
    if (y > 150) return false
  } else {
    if (y > 920) return false
    if (y <= ground(x, z)) return true
    if (y < 560) {
      const near = patches.get(Math.floor(x / 32) * 512 + Math.floor(z / 32))
      if (near)
        for (let [a, b, c, size] of near) {
          let t = (y - b) / size,
            d = ((x - a) ** 2 + (z - c) ** 2) / (size * size),
            base = b - size * 0.44
          if (t < -0.8 || t > 1.34) continue
          if (d < 0.014 && t < 0.65) return true
          if (base < 50) {
            if (t > 0.39 && t < 1.1 && d < 0.8) return true
          } else if (base > 220) {
            if (t > -0.16 && d < (0.84 - 0.55 * t) ** 2) return true
          } else if (d + ((t - 0.3) * 0.92) ** 2 < 0.75) return true
        }
    }
    if (y < 21)
      for (let [a, b, t] of fleet) {
        if (Math.abs(x - a) > 33 || Math.abs(z - b) > 33) continue
        let u = Math.abs((x - a) * Math.cos(t) - (z - b) * Math.sin(t)),
          v = (z - b) * Math.cos(t) + (x - a) * Math.sin(t)
        if (
          (u < 9.5 && Math.abs(v) < 30 && y <= 6) ||
          (u < 7.5 && Math.abs(v - 6) < 12.5 && y <= 13.5) ||
          (u < 4 && Math.abs(v - 8) < 3 && y <= 19.5)
        )
          return true
      }
    if (y < 206.5 && Math.abs(x - 895) < 39 && Math.abs(z - 2214) < 39) {
      const radius =
        y < 10
          ? 35
          : y < 15
            ? 29
            : y < 164
              ? 24 - y / 16
              : y < 180
                ? 22
                : y < 195
                  ? 15
                  : y < 199
                    ? 18
                    : 18 - (y - 199) * 2
      if ((x - 895) ** 2 + (z - 2214) ** 2 < radius ** 2) return true
    }
    if (ax < 252 && Math.abs(z) < 50 && y < archTop(x) && y > 220 - ax * ax * 0.0024) return true
    if (x > 1300 && x < 2400 && z > -50 && z < 1040) {
      for (let i = 0; i < blocks.length; i++) {
        const [a, b, w, h] = blocks[i],
          u = Math.abs(a - x),
          v = Math.abs(b - z),
          style = i % 4
        let r = style === 1 && y > h * 0.66 ? w * 0.84 : w
        if (u <= r + 1 && v <= r + 1 && u + v <= r * (2 - [0.15, 0.2, 0.31, 0.49][style]) + 2 && y < h + 4)
          return true
        if (Math.max(u, v) < w * 0.51 && y < h + 17) return true
      }
    }
    if (az < 41 && ax <= 801 && y < 346) {
      const dx = Math.abs(ax - 404)
      if (az <= 18 && y >= 140 && y <= 159) return true
      if ((dx < 28 && az < 40.5 && y < 16) || (dx < 20 && az < 32 && y < 28)) return true
      if (dx <= 13.5 && Math.abs(az - 21) <= 7.5 && y <= 341) return true
      if (dx <= 11.5 && az <= 16) {
        if ([66, 126, 268, 311].some((h) => Math.abs(y - h) < 6)) return true
        if (dx <= 3.1)
          for (let [a, b] of [
            [32, 60],
            [72, 120],
            [274, 305],
          ])
            if (y >= a && y <= b && Math.abs(az - Math.abs(((y - a) / (b - a)) * 30 - 15)) < 3.4) return true
      }
      if (Math.abs(az - 17) < 2.4 && y > 156) {
        const t = (x) => 178 + 153 * (1 - Math.abs(x - 404) / 404) ** 2,
          a = Math.floor(ax / 20) * 20
        const top = t(a) + ((t(a + 20) - t(a)) * (ax - a)) / 20
        if (
          Math.abs(y - top) < 2.5 ||
          (Math.abs(az - 17) < 1 && Math.abs(ax - Math.round(ax / 20) * 20) < 1 && y < top)
        )
          return true
      }
    }
  }
  if (y <= 150 && Math.hypot(x, z) > 2870) {
    let a = (Math.round((Math.atan2(x, z) * 8) / tau) * tau) / 8,
      u = Math.abs(x * Math.cos(a) - z * Math.sin(a)),
      v = z * Math.cos(a) + x * Math.sin(a) - 3200
    if ((u < 49 && Math.abs(v) < 82 && y < 120.5) || (u < 32.5 && v > -308 && v < 72 && y > 119 && y < 121))
      return true
    if (u > 24 && u < 28 && v < -80 && v > -302 && y > 106 && y < 120) return true
    if (u >= 29 && u < 34 && v > -33 && v < 37 && y > 121 && y < 145) return true
    if (u < 36.5 && v > -37 && v < 47 && y >= 121 && (u >= 33.5 || v >= 43.5 || y >= 146.5)) return true
  }
  return false
}
export function clear(a, b, fleet = ships, arena = 0) {
  let n = Math.ceil(dist(a, b) / 4)
  for (let i = 1; i < n; i++) if (solid(vec(a).lerp(b, i / n), fleet, arena)) return false
  return true
}
const center = () => ({ x: 0, y: 450, z: 0 })
export function create(shared = false, training = false, bots = true, arena = 0) {
  arena = arenaId(arena)
  let s = {
    arena,
    time: -3,
    patrol: true,
    king: -1,
    left: 300,
    shared,
    training,
    win: -1,
    crown: center(),
    drop: 0,
    planes: [],
    boxes: [],
    shots: [],
    events: [],
    seq: 0,
  }
  for (let i = 0; i < 8; i++) {
    let p = pilot(i, i % 4, names[i], true)
    p.out = !bots
    s.planes.push(p)
  }
  for (let i = 0; i < 16; i++) {
    let a = (i * tau) / 16,
      d = i % 2 ? 960 : 2040,
      x = d * Math.sin(a),
      z = d * Math.cos(a)
    s.boxes.push({ x, z, y: Math.max(ground(x, z, arena) + 100, i % 2 ? 510 : 320), type: i % 5, cd: 0 })
  }
  return s
}
export function pilot(i, j, name, bot = false) {
  return {
    i,
    j,
    name,
    bot,
    ...spawn(i),
    q: null,
    acro: false,
    pitch: 0,
    bank: 0,
    speed: 0,
    wx: 0,
    wy: 0,
    wz: 0,
    wake: 0,
    weatherTime: null,
    region: 0,
    vx: null,
    vy: 0,
    vz: 0,
    omega: 0,
    alpha: 0,
    beta: 0,
    load: 0,
    stall: false,
    hp: hp[j],
    heat: 0,
    cool: 0,
    hot: false,
    dead: 0,
    age: 0,
    miss: 0,
    item: -1,
    shield: 0,
    boost: 0,
    nitro: 1,
    turbo: false,
    recharge: 0,
    exhausted: false,
    tookControl: false,
    heal: 0,
    lock: 0,
    target: -1,
    kills: 0,
    deaths: 0,
    steals: 0,
    hold: 0,
    best: 0,
    streak: 0,
    hits: 0,
    fired: 0,
    assists: 0,
  }
}
function event(s, t, p, k = -1, extra = 0) {
  s.events.push({ id: ++s.seq, t, x: p.x, y: p.y, z: p.z, i: p.i, k, extra, time: s.time })
  if (s.events.length > 36) s.events.shift()
}
function crown(s, k) {
  s.king = k
  if (!s.shared) s.left = 300
  for (let p of s.planes) p.streak = 0
  if (k >= 0) {
    let p = s.planes[k]
    p.steals++
    event(s, 'crown', p)
  }
}
export function drop(s, p) {
  if (p.i !== s.king) return
  crown(s, -1)
  s.crown = vec(p)
  s.crown.y = Math.max(250, ground(p.x, p.z, s.arena) + 100, p.y)
  if (solid(s.crown, s.patrol ? fleetAt(s.time) : ships, s.arena) || s.crown.length() > 2950)
    s.crown = center()
  s.drop = s.time
}
function death(s, p, k, t) {
  p.hp = 0
  p.deaths++
  p.dead = s.mode === 'squad' ? Math.min(20, 2 + 3 * p.deaths) : s.mode === 'last' ? 1 : 5
  if (s.mode === 'last') p.fell = s.time
  if (s.mode === 'squad' && k >= 0) s.points[s.teams[k]]++
  p.protect = false
  let a = s.planes[k]
  if (a) a.kills++
  for (let [id, stamp] of Object.entries(p.damage || {}))
    if (+id !== k && s.time - stamp < 8) s.planes[id].assists++
  p.damage = {}
  event(s, 'death', p, k, t)
  if (s.king === p.i) {
    if (a && !a.dead && !a.out) crown(s, k)
    else drop(s, p)
  }
}
function hurt(s, p, k, v, t) {
  if (p.dead || p.protect) return
  if (p.shield > 0) {
    let n = Math.min(v, p.armor)
    p.armor -= n
    v -= n
    if (!p.armor) p.shield = 0
  }
  p.hp -= v
  ;(p.damage ??= {})[k] = s.time
  p.heal = 0
  s.planes[k].hits++
  event(s, 'hit', p, k)
  if (p.hp <= 0) death(s, p, k, t)
}
function ai(s, p, fleet) {
  let king = s.king === p.i,
    goal = s.planes[s.king] || s.crown
  let a = s.time * 0.144 + p.i,
    b = king ? { x: 2020 * Math.sin(a), z: 2000 * Math.cos(a), y: 910 + 175 * Math.cos(a * 4) } : goal
  if (s.training) {
    b = { x: 1450 * Math.cos(a), z: 1430 * Math.sin(a), y: 760 }
  }
  if (!king && s.king >= 0 && !p.miss && p.item < 0 && p.i % 2) {
    let box = s.boxes.find((q) => !q.cd && dist(p, q) < 510 && dir(p).dot(vec(q).sub(p).normalize()) > 0.76)
    if (box) b = box
  }
  if (s.mode) {
    let nearest = Infinity
    b = null
    for (const q of s.planes) {
      if (q === p || !alive(q) || allied(s, p, q)) continue
      const score = dist(p, q) + (q.protect ? 300 : 0)
      if (score < nearest) {
        nearest = score
        b = q
      }
    }
    const center = { x: 0, y: Math.min(1050, s.radius * 0.39), z: 0 }
    if (p.age < 7 || !b || (s.mode === 'last' && range(p) > s.radius * 0.79 && dir(p).dot(vec(p)) > 0))
      b = center
  }
  let d = dist(p, b),
    f = dir(p),
    v = vec(b).sub(p)
  // Casual pilots take time to reacquire humans after a pass. Bot duels
  // retain their usual pace and weapon damage stays identical for everyone.
  const casual = !s.veteran && b.bot === false && !king
  if (casual && (p.focusId !== b.i || p.focusDeaths !== b.deaths)) {
    p.focusId = b.i
    p.focusDeaths = b.deaths
    p.reactAt = s.time + 0.55 + 0.08 * (p.i % 4)
  } else if (!casual) p.focusId = -1
  if (!king && b.speed) v.addScaledVector(groundVelocity(b), ((casual ? 0.68 : 1) * d) / shotSpeed(p.speed))
  let e = wrap(Math.atan2(-v.x, -v.z) - p.yaw),
    pitch = Math.atan2(v.y, Math.hypot(v.x, v.z))
  for (let i = 1; i <= 5; i++) {
    let l = vec(p).addScaledVector(f, 85 * i)
    if (solid(l, fleet, s.arena) || ground(l.x, l.z, s.arena) > l.y - 60) pitch = Math.max(pitch, 0.83)
  }
  if (s.mode && p.y < Math.min(560, s.radius * 0.36)) pitch = Math.max(pitch, 0.36)
  let fire =
    !s.training &&
    !king &&
    (s.mode ? b.i != null : s.king >= 0) &&
    d < (casual ? 650 : 950) &&
    (!casual || (s.time >= p.reactAt && b.age > 6)) &&
    f.dot(v.normalize()) > 0.982 &&
    Math.sin(s.time * 3 + p.i * 8) > (s.mode === 'last' ? (casual ? 0.94 : 0.84) : casual ? 0.79 : 0.05) &&
    !obscured(p, b, s.time, s.arena)
  return {
    gas: ((king ? 0.98 : 0.84 + 0.15 * Math.cos(p.i * 3)) * tactical[p.j]) / max[p.j],
    pitch: clamp((pitch - p.pitch) * 3),
    roll: clamp(-e * 1.4),
    yaw: clamp(-e * 2),
    fire,
    use: p.hp < 70 || king,
    aim:
      (!casual || (b.age > 6 && s.time >= p.reactAt)) &&
      (!s.mode || b.i != null) &&
      p.lock < 1 &&
      d < (casual ? 580 : 830) &&
      f.dot(v.normalize()) > 0.952,
  }
}
export function orient(p, q) {
  p.q = q.normalize().toArray()
  const e = new Euler().setFromQuaternion(q, 'YXZ')
  p.yaw = e.y
  p.pitch = e.x
  p.bank = e.z
}
// Wing trailing corners, nozzle centres, leading edge and control surfaces
// in the same local frame as the Blender models.
export const airframes = [
  {
    tip: [5.57, 0.105, -0.73],
    engine: [0, 0.06, 4.98],
    nose: 6.73,
    wing: [3.4, 0.15, -0.45],
    fin: [1.37, 2.19, 3.9],
    gun: 1.65,
  },
  {
    tip: [5.12, 0.105, 3.31],
    engine: [0.815, 0.04, 5.12],
    nose: 8.56,
    wing: [3, 0.15, 1.71],
    fin: [1.97, 2.59, 3.69],
    gun: 1.78,
  },
  {
    tip: [7.45, 0.105, 0.85],
    engine: [1.63, 1.42, 4.31],
    nose: 6.13,
    wing: [4.5, 0.15, -0.4],
    fin: [3.23, 1.93, 4.22],
    gun: 2.41,
  },
  {
    tip: [6.92, 0.105, 2.29],
    engine: [1.34, 0.11, 3.63],
    nose: 7.08,
    wing: [3.5, 0.15, 0.63],
    fin: [4.88, 0.93, 2.47],
    gun: 2.1,
  },
  {
    tip: [7.18, 0.53, 0.61],
    engine: [3.854, -1.253, 2.1],
    nose: 6.55,
    wing: [4.67, 0.69, 0.52],
    fin: [2.04, 2.677, 5.25],
    gun: 1.12,
  },
]
export const probes = airframes.map(({ tip, engine, nose, wing, fin }, i) => [
  [0, -0.8, 0],
  [0, -0.15, -nose],
  [0, 0, [4.98, 4.6, 4.2, 3.28, 2.93][i]],
  [0, [1.54, 1.37, 1.71, 1.3, 1.54][i], -1.7],
  ...[-1, 1].flatMap((k) =>
    [
      tip,
      wing,
      fin,
      engine,
      ...(i === 4 ? [[3.854,-2.327,-.82], [3.854,-1.253,-1.7], [2.04,.68,6.06]] : []),
      ...(i === 2
        ? [
            [1.63, 2.22, 1.65],
            [5.27, -0.865, -0.25],
          ]
        : i === 0
          ? [[5.65, 0.91, -1]]
          : []),
    ].map(([x, y, z]) => [x * k, y, z]),
  ),
])
function impact(p, prev, before, fleet, arena) {
  let q = rot(p),
    steps = Math.max(1, Math.ceil(dist(p, prev) / 1.8))
  for (let i = 1; i <= steps; i++) {
    let u = i / steps,
      o = before.clone().slerp(q, u),
      center = prev.clone().lerp(p, u)
    for (let [x, y, z] of probes[p.j]) {
      if (solid(new V(x, y, z).applyQuaternion(o).add(center), fleet, arena)) {
        Object.assign(p, center)
        if (!p.bot) orient(p, o)
        return true
      }
    }
  }
  return false
}
export function move(p, c, dt) {
  let j = p.j,
    b = clamp(c.roll || 0),
    t = clamp(c.pitch || 0)
  p.age += dt
  if (p.bot) {
    p.bank += clamp(wrap(-b * (c.soft ? 0.72 : 1.13) - p.bank) * 5) * roll[j] * dt * 0.01745
  }
  // The pickup takes precedence and leaves the on-board reservoir intact.
  if (!c.turbo) p.exhausted = false
  p.turbo = !!(c.turbo && !p.exhausted && !p.boost && p.nitro > 0 && p.speed >= 68)
  if (p.turbo) {
    p.nitro = Math.max(0, p.nitro - dt / 3)
    p.recharge = 1
    if (p.nitro < 1e-6) {
      p.nitro = 0
      p.exhausted = true
    }
  } else if (p.recharge > 0) p.recharge = Math.max(0, p.recharge - dt)
  else p.nitro = Math.min(1, p.nitro + dt / 8)
  const burn = p.turbo || p.boost > 0
  let rate = roll[j] / 135,
    desired = burn ? 3 * max[j] : clamp(c.gas || 0, 0, 1) * max[j]
  if (!p.bot && (p.q || p.speed >= 68 || Math.abs(p.y - 124) > 0.01)) {
    orient(p, advanceAir(p, c, dt, rot(p), (roll[j] * Math.PI) / 180, desired, burn))
  } else {
    // The runway constrains vertical motion. AI retains its navigation controller.
    p.speed +=
      clamp(
        (desired - p.speed) * (burn ? 2.4 : 1.35) - 23 * Math.sin(p.pitch) - 8 * Math.abs(Math.sin(p.bank)),
        -85,
        burn ? 169 : 82,
      ) * dt
    if (!p.bot || (p.speed < 68 && p.age < 6 && p.y <= 124.01 && !p.q)) {
      p.pitch = 0
      p.bank = 0
      p.y = 124
    } else {
      let turn = (p.speed > 45 ? 1 : 0.45) * rate
      p.yaw = wrap(
        p.yaw + dt * turn * (Math.sin(p.bank) * 1.22 - (c.yaw || 0) * 0.62 + Math.sin(p.bank) * t * 0.62),
      )
      p.pitch = clamp(
        p.pitch + dt * (turn * t * 1.14 * Math.cos(p.bank) - (p.speed < 46 ? 0.65 : 0)),
        -1.54,
        1.54,
      )
      if (p.age < 4.3 && !c.manual && p.pitch < 0.105 && t >= 0)
        p.pitch = Math.min(0.105, p.pitch + dt * 0.43)
    }
  }
  if (p.weatherTime != null) {
    p.weatherTime += dt
    if (p.q || p.bot) wind(p, p.weatherTime, p.region, ground)
  }
  const velocity = groundVelocity(p)
  let path = velocity.clone().normalize(),
    pos = vec(p).addScaledVector(velocity, dt),
    len = pos.length(),
    n = pos.clone().normalize(),
    out = n.dot(path)
  const margin = Math.max(430, p.speed * 0.85)
  if (len > 3980 - margin && out > 0) {
    let u = clamp((len - 3980 + margin) / margin, 0, 1)
    p.yaw = wrap(p.yaw + clamp(wrap(Math.atan2(pos.x, pos.z) - p.yaw)) * dt * u * 3)
    if (p.bot || p.y > 2800) p.pitch += clamp(-Math.asin(n.y) * 0.3 - p.pitch) * dt * u * 2
    if (p.q) {
      const before = rot(p)
      orient(p, rot({ ...p, q: null }))
      storeVelocity(p, motion(p).applyQuaternion(rot(p).multiply(before.invert())))
    }
    if (!p.bot && p.y < 2800) n.setY(0).normalize()
    pos.addScaledVector(n, -out * u * p.speed * dt)
  }
  if (len > 3990) pos.clampLength(0, 3990)
  Object.assign(p, { x: pos.x, y: pos.y, z: pos.z })
}
export function step(s, cmd, dt = 1 / 60) {
  if (s.win >= 0) return
  s.time += dt
  if (s.time < 0) return
  if (s.mode) {
    s.left = Math.max(0, 300 - s.time)
    if (s.left < 1e-7) s.left = 0
    if (s.mode === 'last') s.radius = radius(s.left)
  }
  const fleet = s.arena ? [] : s.patrol ? fleetAt(s.time) : ships
  let cap = 1e9,
    who = -1
  if (s.king < 0 && s.time - s.drop > 15) s.crown = center()
  const previous = []
  const existing = s.shots.length
  const leaders = s.planes
    .filter((p) => !p.out && !p.dead && p.speed > 90)
    .map((p) => ({ i: p.i, x: p.x, y: p.y, z: p.z, f: track(p) }))
  for (let box of s.boxes) box.cd = Math.max(0, box.cd - dt)
  for (let p of s.planes) {
    if (p.out) continue
    if (p.dead) {
      if (s.mode === 'last') continue
      p.dead = Math.max(0, p.dead - dt)
      if (!p.dead) {
        let old = { ...p }
        p.aggressive = false
        Object.assign(p, pilot(p.i, p.j, p.name, p.bot))
        for (let k of ['kills', 'deaths', 'steals', 'best', 'hold', 'hits', 'fired', 'assists']) p[k] = old[k]
      }
      continue
    }
    let c = p.bot ? ai(s, p, fleet) : cmd[p.i] || {},
      prev = vec(p),
      before = rot(p)
    previous[p.i] = prev
    p.weatherTime = s.time - dt
    p.region = s.arena
    p.wake = wakeStrength(p, leaders)
    move(p, c, dt)
    if (impact(p, prev, before, fleet, s.arena)) {
      death(s, p, -1, 'Impacto')
      continue
    }
    if (s.mode === 'last' && range(p) > s.radius) {
      p.hp -= hp[p.j] * (s.left <= 60 ? 0.2 : 0.09) * dt
      if (p.hp <= 0) {
        death(s, p, -1, 'Domo')
        continue
      }
    }
    p.protect = p.age < 3 && !c.fire && !p.aggressive
    if (c.fire) p.aggressive = true
    for (let k of ['boost', 'shield', 'cool', 'heal']) p[k] = Math.max(0, p[k] - dt)
    if (p.heal) p.hp = Math.min(hp[p.j], p.hp + 6.25 * dt)
    if (!p.protect) {
      if (!s.mode && s.king < 0) {
        let f = vec(p).sub(prev),
          g = prev.clone().sub(s.crown),
          l = f.lengthSq(),
          b = f.dot(g),
          disc = b * b - l * (g.lengthSq() - 625)
        if (l && disc >= 0) {
          let t = (-b - Math.sqrt(disc)) / l
          if ((t >= 0 && t <= 1 && t < cap) || (g.lengthSq() < 625 && cap > 0)) {
            cap = Math.max(0, t)
            who = p.i
          }
        }
      }
      for (let q of s.boxes)
        if (!q.cd && dist(q, p) < 48) {
          if (q.type === 0) {
            if (p.miss) continue
            p.miss = 1
          } else {
            if (p.item >= 0 && !c.swap) continue
            p.item = q.type
          }
          q.cd = 25
          event(s, 'item', p, q.type)
        }
    }
    if (c.use && p.item > 0 && !p.used) {
      let k = p.item
      p.item = -1
      event(s, 'use', p, k)
      if (k === 1) {
        p.shield = 5
        p.armor = 50
      }
      if (k === 2) p.boost = 3
      if (k === 3) p.heal = 4
      if (k === 4) for (let m of s.shots) if (m.target === p.i) m.target = -1
    }
    p.used = !!c.use
    let f = dir(p),
      tgt = -1,
      best = 0.94
    if (c.aim && p.miss && !c.cancel)
      for (let q of s.planes)
        if (
          (c.follow == null || q.i === c.follow) &&
          !q.dead &&
          !q.out &&
          p !== q &&
          !allied(s, p, q) &&
          !q.protect &&
          dist(p, q) < 850
        ) {
          let dot = f.dot(vec(q).sub(p).normalize())
          if (dot > best && clear(p, q, fleet, s.arena) && !obscured(p, q, s.time, s.arena)) {
            best = dot
            tgt = q.i
          }
        }
    if (c.aim) {
      p.lock = tgt < 0 ? 0 : Math.min(1, p.target === tgt ? p.lock + dt / 1.3 : dt)
      p.target = tgt
    }
    const locked = s.planes[p.target]
    const m =
      !c.aim &&
      p.lock >= 1 &&
      p.miss &&
      !c.cancel &&
      locked &&
      (c.follow == null || c.follow === locked.i) &&
      !allied(s, p, locked) &&
      !locked.out &&
      !locked.dead &&
      !locked.protect &&
      dist(p, locked) < 850 &&
      f.dot(vec(locked).sub(p).normalize()) > 0.94 &&
      clear(p, locked, fleet, s.arena) &&
      !obscured(p, locked, s.time, s.arena)
    if (p.heat < 0.28) p.hot = false
    let gun = c.fire && !p.hot && !p.cool
    if (m || gun) {
      let pos = vec(p).addScaledVector(f, airframes[p.j].nose + 0.35)
      if (!m) pos.add(new V((p.fired % 2 ? 1 : -1) * airframes[p.j].gun, -0.25, 0).applyQuaternion(rot(p)))
      let shot = {
        ...pos,
        speed: shotSpeed(p.speed, m),
        v: f,
        k: p.i,
        life: m ? 6 : 1.23,
        target: m ? p.target : -1,
        m: !!m,
      }
      s.shots.push(shot)
      p.fired++
      if (m) {
        p.miss = 0
        event(s, 'missile', p, p.target)
      } else {
        p.cool = 0.065
        p.heat += 1 / 60
        if (p.heat >= 0.999) p.hot = true
      }
    }
    if (!c.aim) {
      p.lock = 0
      p.target = -1
    }
    if (!c.fire || p.hot) p.heat = Math.max(0, p.heat - dt * 0.4)
  }
  if (who >= 0 && s.king < 0 && !s.planes[who].dead) crown(s, who)
  s.shots = s.shots.filter((m, index) => {
    let q = s.planes[m.target]
    if (q && !q.dead && !q.out) {
      let v = vec(q).sub(m).normalize()
      if (v.dot(m.v) < -0.1 || !clear(m, q, fleet, s.arena)) m.target = -1
      else m.v.lerp(v, dt * 4).normalize()
    }
    let d = (m.speed ?? (m.m ? 430 : 900)) * dt,
      a = vec(m),
      b = a.clone().addScaledVector(m.v, d)
    if (solid(b, fleet, s.arena) || !clear(a, b, fleet, s.arena) || b.length() > 4000) return false
    let victim,
      near = Infinity
    for (let p of s.planes)
      if (!p.dead && !p.out && !p.protect && p.i !== m.k && !allied(s, p, s.planes[m.k])) {
        // Sweep in the target frame. New shots originate after movement.
        const start = index < existing && previous[p.i] ? previous[p.i] : vec(p)
        const v = start.clone().sub(a)
        const relative = b.clone().sub(a).sub(vec(p).sub(start))
        const k = clamp(v.dot(relative) / (relative.lengthSq() || 1), 0, 1)
        if (k < near && v.addScaledVector(relative, -k).lengthSq() < (m.m ? 400 : 144)) {
          victim = p
          near = k
        }
      }
    if (victim) {
      hurt(s, victim, m.k, m.m ? 55 : 6, m.m ? 'Míssil' : 'Metralhadora')
      return false
    }
    Object.assign(m, b)
    return (m.life -= dt) > 0
  })
  if (s.mode) return resolve(s, hp)
  if (s.king >= 0) {
    let p = s.planes[s.king]
    p.hold += dt
    p.streak += dt
    p.best = Math.max(p.best, p.streak)
    if (!s.training && (s.left -= dt) < 1e-7) {
      s.left = 0
      s.win = s.king
    }
  }
}
