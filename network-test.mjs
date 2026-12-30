import assert from 'node:assert/strict'
import { pilot, move, vec, dir, dist, rot, orient, max } from './sim.js'
import { flightLink } from './network.js'

// Identical ordered WebSocket deliveries for both clients, with bursty arrivals.
const speed = 200,
  command = { gas: speed / max[0], free: true }
function aircraft(i) {
  return { ...pilot(i, 0, 'Test'), x: i * 300, y: 700, z: 1500, yaw: 0, age: 7, speed }
}
function incoming() {
  let last = 0
  return Array.from({ length: 241 }, (_, n) => {
    const time = n / 20
    const delay = 0.045 + ((n * 37) % 61) / 1000 + (n % 53 === 31 ? 0.125 : 0)
    last = Math.max(last, time + delay)
    const planes = [0, 1].map((i) => ({
      ...aircraft(i),
      z: 1500 - speed * time,
      ack: time - 0.045 - ((n * 11) % 27) / 1000,
    }))
    return { at: last, s: { time, planes, shots: [], win: -1 } }
  })
}
function trial(hz, legacy) {
  let s,
    last,
    prev,
    net = flightLink(),
    queue = incoming(),
    errors = [[], []],
    tick = 0
  for (let f = 0; f < 12 * hz; f++) {
    const now = f / hz,
      dt = 1 / hz
    while (queue[0]?.at <= now) {
      const old = s,
        packet = queue.shift()
      s = packet.s
      last = packet.at
      if (!legacy) net.receive(s, old, 0, last)
      else if (old?.time > 0) {
        const p = s.planes[0],
          a = old.planes[0]
        if (dist(p, a) < 95) {
          if (p.q && a.q) orient(p, rot(p).slerp(rot(a), 0.64))
          for (const k of ['x', 'y', 'z']) p[k] += (a[k] - p[k]) * 0.64
        }
      }
    }
    if (!s) continue
    if (now >= tick) {
      net.record(command, now)
      tick = now + 0.03
    }
    if (!legacy) net.frame(s, command, now, dt)
    else if (now - last < 0.125) {
      move(s.planes[0], command, dt)
      const p = s.planes[1]
      Object.assign(p, vec(p).addScaledVector(dir(p), p.speed * dt))
    }
    const z = s.planes.map((p) => p.z)
    if (now > 2) z.forEach((x, i) => errors[i].push(Math.abs(prev[i] - x - speed * dt)))
    prev = z
  }
  return errors.map((list) => list.sort((a, b) => a - b)[Math.floor(list.length * 0.99)])
}
for (const hz of [60, 72, 90]) {
  const before = trial(hz, true),
    after = trial(hz, false)
  console.log(hz, 'Hz, p99 frame displacement error (m), local / remote', before, after)
  for (let i = 0; i < 2; i++) assert.ok(after[i] < before[i] * 0.4)
}
const link = flightLink()
let s = { time: 10, planes: [aircraft(0), aircraft(1)], shots: [], win: -1 }
link.receive(s, null, 0, 10)
for (let n = 1; n <= 90; n++) {
  const now = 10 + n / 90
  link.frame(s, { ...command, roll: 1 }, now, 1 / 90)
  if (n === 1) assert.ok(s.planes[0].bank < 0)
}
assert.ok(Math.abs(s.planes[0].z - 1450) < 0.5)
const reset = {
  ...s,
  time: 11,
  planes: [
    { ...aircraft(0), deaths: 1, z: 2400 },
    { ...aircraft(1), dead: 3 },
  ],
}
link.receive(reset, s, 0, 11)
assert.equal(reset.planes[0].z, 2400)
assert.equal(reset.planes[1].z, 1500)
console.log('Immediate stick, bounded outage, respawn OK')
