import { Vector3 as V, Quaternion, Euler } from 'three'
export const jets = ['Andorinha', 'Falcão', 'Condor', 'Arraia'],
  hp = [85, 95, 130, 105],
  max = [215, 255, 185, 220],
  roll = [155, 115, 85, 125],
  items = ['Míssil', 'Escudo', 'Impulso', 'Reparo', 'Flares'],
  colors = [0x1f83dd, 0xf7462a, 0xffb720, 0x00c2aa],
  names = ['Vega', 'Falésia', 'Brisa', 'Ícaro', 'Lua', 'Raio', 'Nimbo', 'Trovão']
export const clamp = (x, l = -1, h = 1) => Math.max(l, Math.min(h, x)),
  tau = Math.PI * 2,
  wrap = (x) => Math.atan2(Math.sin(x), Math.cos(x)),
  rot = (p) => new Quaternion().setFromEuler(new Euler(p.pitch, p.yaw, p.bank, 'YXZ')),
  vec = (p) => new V(p.x, p.y, p.z),
  dir = (p) => new V(0, 0, -1).applyQuaternion(rot(p)),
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
export function ground(x, z) {
  let h = -30
  for (let [a, b, w, y] of peaks) {
    let u = ((x - a) ** 2 + (z - b) ** 2) / w ** 2
    if (u < 1.2) h = Math.max(h, y * (1 - u ** 1.5) - 14)
  }
  let river = Math.abs(x - 170 * Math.sin(z / 260))
  if (z < -800) h = Math.min(h, (river - 115) * 3)
  let lane = Math.min(Math.abs(x), Math.abs(z), Math.abs(Math.abs(x) - Math.abs(z)) * 0.707)
  if (x * x + z * z > 420000) h = Math.min(h, 54 + Math.max(0, lane - 63) * 2.65)
  return h < 0
    ? 0
    : h *
        (1 +
          0.05 * Math.sin(x * 0.041 + z * 0.016) +
          0.045 * Math.cos(z * 0.073) +
          0.08 * Math.sin(z * 0.022 + x * 0.018))
}
export let blocks = []
for (let i = 0; i < 9; i++)
  for (let j = 0; j < 9; j++) {
    let x = 1370 + i * 104,
      z = 24 + j * 112,
      y = ground(x, z)
    if (y > 35 && i !== 4 && j !== 4 && z > 105) blocks.push([x, z, 25 + r() * 14, y + 60 + r() ** 2 * 420])
  }
export function solid(p) {
  if (p.y < 208 && Math.abs(p.x - 895) < 24 && Math.abs(p.z - 2214) < 24) return true
  if (p.y < ground(p.x, p.z) + 3) return true
  if (Math.abs(p.x) < 240 && Math.abs(p.z) < 40 && p.y > 260 - p.x * p.x * 0.002 && p.y < 314) return true
  if (p.x > 1300 && p.x < 2400 && p.z > -50 && p.z < 1040)
    for (let [x, z, w, h] of blocks)
      if (p.y < h + 3 && Math.abs(p.x - x) < w + 2 && Math.abs(p.z - z) < w + 2) return true
  if (
    Math.abs(p.z - 1650) < 18 &&
    Math.abs(p.x) < 800 &&
    (Math.abs(p.y - 148) < 9 || (Math.abs(Math.abs(p.x) - 403) < 13 && p.y < 335))
  )
    return true
  return false
}
export function clear(a, b) {
  let n = Math.ceil(dist(a, b) / 28)
  for (let i = 1; i < n; i++) if (solid(vec(a).lerp(b, i / n))) return false
  return true
}
const center = () => ({ x: 0, y: 450, z: 0 })
export function create(shared = false, training = false, bots = true) {
  let s = {
    time: -3,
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
    s.boxes.push({ x, z, y: Math.max(ground(x, z) + 100, i % 2 ? 510 : 320), type: i % 5, cd: 0 })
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
    pitch: 0,
    bank: 0,
    speed: 0,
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
  s.crown.y = Math.max(250, ground(p.x, p.z) + 100, p.y)
  if (solid(s.crown) || s.crown.length() > 2950) s.crown = center()
  s.drop = s.time
}
function death(s, p, k, t) {
  p.hp = 0
  p.dead = 5
  p.deaths++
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
function ai(s, p) {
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
  let d = dist(p, b),
    f = dir(p),
    v = vec(b).sub(p)
  if (!king && b.speed) v.addScaledVector(dir(b), (b.speed * d) / 900)
  let e = wrap(Math.atan2(-v.x, -v.z) - p.yaw),
    pitch = Math.atan2(v.y, Math.hypot(v.x, v.z))
  for (let i = 1; i <= 5; i++) {
    let l = vec(p).addScaledVector(f, 85 * i)
    if (solid(l) || ground(l.x, l.z) > l.y - 60) pitch = Math.max(pitch, 0.83)
  }
  let fire =
    !s.training &&
    !king &&
    s.king >= 0 &&
    d < 950 &&
    f.dot(v.normalize()) > 0.982 &&
    Math.sin(s.time * 3 + p.i * 8) > 0.05
  return {
    gas: king ? 0.98 : 0.84 + 0.15 * Math.cos(p.i * 3),
    pitch: clamp((pitch - p.pitch) * 3),
    roll: clamp(-e * 1.4),
    yaw: clamp(-e * 2),
    fire,
    use: p.hp < 70 || king,
    aim: p.lock < 1 && d < 830 && f.dot(v.normalize()) > 0.952,
  }
}
export function move(p, c, dt) {
  let j = p.j,
    b = clamp(c.roll || 0),
    t = clamp(c.pitch || 0),
    free = c.free
  p.age += dt
  if (free) p.bank = wrap(p.bank - b * roll[j] * dt * 0.01745)
  else p.bank += clamp(wrap(-b * (c.soft ? 0.72 : 1.13) - p.bank) * 5) * roll[j] * dt * 0.01745
  let rate = roll[j] / 135,
    desired = clamp(c.gas || 0, 0, 1) * max[j] + (p.boost > 0 ? 120 : 0)
  p.speed += clamp((desired - p.speed) * 1.35 - 23 * Math.sin(p.pitch) - 8 * Math.abs(p.bank), -85, 82) * dt
  if (p.speed < 68 && p.age < 6 && p.y <= 124.01) {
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
    if (p.age < 4.3 && !free && !c.manual && p.pitch < 0.105 && t >= 0)
      p.pitch = Math.min(0.105, p.pitch + dt * 0.43)
  }
  let pos = vec(p).addScaledVector(dir(p), p.speed * dt),
    len = pos.length(),
    n = pos.clone().normalize(),
    out = n.dot(dir(p))
  if (len > 3550 && out > 0) {
    let u = clamp((len - 3550) / 430, 0, 1)
    p.yaw = wrap(p.yaw + clamp(wrap(Math.atan2(pos.x, pos.z) - p.yaw)) * dt * u * 3)
    p.pitch += clamp(-Math.asin(n.y) * 0.3 - p.pitch) * dt * u * 2
    pos.addScaledVector(n, -out * u * p.speed * dt)
  }
  if (len > 3990) pos.clampLength(0, 3990)
  Object.assign(p, { x: pos.x, y: pos.y, z: pos.z })
}
export function step(s, cmd, dt = 1 / 60) {
  if (s.win >= 0) return
  s.time += dt
  if (s.time < 0) return
  let cap = 1e9,
    who = -1
  if (s.king < 0 && s.time - s.drop > 15) s.crown = center()
  for (let box of s.boxes) box.cd = Math.max(0, box.cd - dt)
  for (let p of s.planes) {
    if (p.out) continue
    if (p.dead) {
      p.dead = Math.max(0, p.dead - dt)
      if (!p.dead) {
        let old = { ...p }
        p.aggressive = false
        Object.assign(p, pilot(p.i, p.j, p.name, p.bot))
        for (let k of ['kills', 'deaths', 'steals', 'best', 'hold', 'hits', 'fired', 'assists']) p[k] = old[k]
      }
      continue
    }
    let c = p.bot ? ai(s, p) : cmd[p.i] || {},
      prev = vec(p)
    move(p, c, dt)
    if (p.age > 6 && Math.hypot(p.x, p.z) > 2950 && p.y < 152) {
      for (let i = 0; i < 8; i++) {
        let a = spawn(i)
        if (Math.hypot(p.x - a.x, p.z - a.z) < 75 && p.y > 111) {
          p.y = 155
          p.pitch = Math.max(0.18, p.pitch)
        }
      }
    }
    if (solid(p)) {
      death(s, p, -1, 'Impacto')
      continue
    }
    p.protect = p.age < 3 && !c.fire && !p.aggressive
    if (c.fire) p.aggressive = true
    for (let k of ['boost', 'shield', 'cool', 'heal']) p[k] = Math.max(0, p[k] - dt)
    if (p.heal) p.hp = Math.min(hp[p.j], p.hp + 6.25 * dt)
    if (!p.protect) {
      if (s.king < 0) {
        let f = vec(p).sub(prev),
          g = prev.sub(s.crown),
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
    if (c.aim && p.miss)
      for (let q of s.planes)
        if (!q.dead && !q.out && p !== q && !q.protect && dist(p, q) < 850) {
          let dot = f.dot(vec(q).sub(p).normalize())
          if (dot > best && clear(p, q)) {
            best = dot
            tgt = q.i
          }
        }
    if (c.aim) {
      p.lock = tgt < 0 ? 0 : Math.min(1, p.target === tgt ? p.lock + dt / 1.3 : dt)
      p.target = tgt
    }
    let m = !c.aim && p.lock >= 1 && p.miss && !c.cancel
    if (p.heat < 0.28) p.hot = false
    let gun = c.fire && !p.hot && !p.cool
    if (m || gun) {
      let pos = vec(p).addScaledVector(f, 8)
      if (!m) pos.add(new V(p.fired % 2 ? 1.65 : -1.65, -0.25, 0).applyQuaternion(rot(p)))
      let shot = { ...pos, v: f, k: p.i, life: m ? 6 : 1.23, target: m ? p.target : -1, m: !!m }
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
  s.shots = s.shots.filter((m) => {
    let q = s.planes[m.target]
    if (q && !q.dead && !q.out) {
      let v = vec(q).sub(m).normalize()
      if (v.dot(m.v) < -0.1 || !clear(m, q)) m.target = -1
      else m.v.lerp(v, dt * 4).normalize()
    }
    let d = (m.m ? 430 : 900) * dt,
      a = vec(m),
      b = a.clone().addScaledVector(m.v, d)
    if (solid(b) || b.length() > 4000) return false
    let victim,
      near = Infinity
    for (let p of s.planes)
      if (!p.dead && !p.out && !p.protect && p.i !== m.k) {
        let v = vec(p).sub(a),
          k = clamp(v.dot(m.v), 0, d)
        if (k < near && v.addScaledVector(m.v, -k).lengthSq() < (m.m ? 400 : 144)) {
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
