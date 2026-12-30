import assert from 'node:assert/strict'
import { create, pilot, hp, step } from './sim.js'
import { prepare, radius, resolve, watching } from './battle.js'
import { Vector3 } from 'three'
import { pursuit } from './pursuit.js'
function match(mode, n = 4) {
  const s = create(false, false, false)
  s.time = 10
  for (let i = 0; i < n; i++)
    s.planes[i] = Object.assign(pilot(i, 0, 'P' + i), {
      age: 9,
      x: 260 * i,
      y: 940,
      z: 0,
      yaw: 0,
      speed: 150,
    })
  prepare(s, mode)
  return s
}
function shoot(s, k, i) {
  const p = s.planes[i]
  s.shots.push({ x: p.x, y: p.y, z: p.z + 8, v: new Vector3(0, 0, -1), target: -1, m: false, k, life: 1 })
}
const s = match('squad')
const [p, q, r] = s.planes
Object.assign(r, { x: 0, z: -200 })
p.miss = 1
shoot(s, 0, 2)
step(s, [{ aim: true }])
assert.equal(r.hp, 85)
assert.equal(p.target, -1)
const auto = pursuit()
auto.update(s, p, {}, 1 / 60, true)
assert.equal(auto.id, -1)
for (const delay of [5, 8, 11, 14, 17, 20, 20]) {
  q.hp = 2
  q.age = 10
  shoot(s, 0, 1)
  step(s, {})
  assert.equal(q.dead, delay)
  assert.deepEqual(
    watching(s, 1).map((a) => a.i),
    [3],
  )
  q.dead = 0.001
  step(s, {})
  assert.equal(q.dead, 0)
  assert.equal(q.hp, 85)
}
assert.deepEqual(s.points, [7, 0])
assert.equal(s.king, -1)
s.planes[1].dead = 4
s.planes[3].dead = 4
step(s, {})
assert.equal(s.winner, 0)
const draw = match('squad', 2)
for (const i of [0, 1]) {
  draw.planes[i].hp = 2
  shoot(draw, 1 - i, i)
}
step(draw, {})
assert.equal(draw.winner, -1)
const clock = match('squad')
clock.time = 299.999
clock.points = [5, 9]
step(clock, {})
assert.equal(clock.winner, 1)
const last = match('last')
last.planes[0].hp = 1
shoot(last, 1, 0)
step(last, {})
for (let i = 0; i < 360; i++) step(last, {})
assert.ok(last.planes[0].dead)
assert.equal(watching(last, 0).length, 3)
assert.deepEqual([300, 180, 165, 150, 60, 30, 0].map(radius), [4000, 4000, 3100, 2200, 2200, 1325, 450])
last.time = 270
last.planes[1].x = 2000
last.planes[1].hp = 0.01
step(last, {})
assert.equal(last.events.at(-1).extra, 'Domo')
last.planes[3].dead = 1
resolve(last, hp)
assert.equal(last.win, 2)
const end = match('last')
end.planes[2].kills = 3
end.time = 299.999
step(end, {})
assert.equal(end.win, 2)
const simultaneous = match('last', 2)
for (const i of [0, 1]) {
  simultaneous.planes[i].hp = 2
  shoot(simultaneous, 1 - i, i)
}
step(simultaneous, {})
assert.equal(simultaneous.result, 'Queda simultânea')
assert.equal(simultaneous.win, 0)
console.log('Teams, gun, targeting, cooldowns, spectators, simultaneous deaths, survival and dome OK')
