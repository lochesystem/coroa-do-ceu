import assert from 'node:assert/strict'
import { circuit, courses, beginTrial, raceStep, grade, crossing } from './trials.js'
import { create, spawn, vec, rot, pilot, dist, solid, clamp } from './sim.js'

import { recorder, readGhost, sampleGhost, saveGhost } from './ghost.js'
const disk = new Map()
globalThis.localStorage = {
  getItem: (key) => disk.get(key) ?? null,
  setItem: (key, value) => disk.set(key, value),
}
function start(i, j = 0, arena = 0) {
  const s = create(false, true, false, arena)
  s.planes[0] = pilot(0, j, 'A')
  beginTrial(s, i)
  assert.equal(s.planes.filter((p) => !p.out).length, 1)
  assert.equal(dist(s.planes[0], spawn(0)), 0)
  assert.equal(s.time, -3)
  return s
}
assert.equal(courses.length, 10)
for (const course of [0, 1, 2].flatMap(circuit)) {
  assert.equal(readGhost(course), null)
  let prev = vec(spawn(0))
  for (const g of course.gates) {
    for (let j = 0; j <= 200; j++)
      assert.ok(!solid(prev.clone().lerp(g, j / 200), undefined, course.arena), course.name)
    const a = vec(g).addScaledVector(g.normal, -3),
      b = vec(g).addScaledVector(g.normal, 3)
    assert.ok(crossing(g, a, b).distance < 0.001)
    assert.equal(g.radius, 104 - 4 * course.i)
    const offset = g.normal
      .clone()
      .cross(vec({ x: 0, y: 1, z: 0 }))
      .normalize()
      .multiplyScalar(g.radius - 1)
    assert.ok(crossing(g, a.clone().add(offset), b.clone().add(offset)))
    offset.setLength(g.radius + 1)
    assert.equal(crossing(g, a.add(offset), b.add(offset)), null)
    prev = g
  }
  course.targets.forEach((t, i) => {
    assert.equal(grade(course, t), 3 - i)
    assert.equal(grade(course, t + 0.01), 2 - i)
  })
  for (let j = 0; j < 5; j++) {
    const s = start(course.i, j, course.arena),
      p = s.planes[0],
      r = s.trial
    const capture = recorder(course, j)
    let mid,
      score = 0
    while (!r.done && s.time < 200) {
      const g = course.gates[r.index],
        v = vec(g)
          .sub(p)
          .addScaledVector({ x: p.wx, y: p.wy, z: p.wz }, (-1.15 * dist(g, p)) / Math.max(68, p.speed))
          .applyQuaternion(rot(p).invert())
      const prior = vec(p),
        gateIndex = r.index
      raceStep(s, {
        free: true,
        gas: ([215, 255, 185, 220, 173][j] * 3.6) / 1700,
        yaw: clamp(6 * Math.atan2(v.x, -v.z)),
        pitch: clamp(6 * Math.atan2(v.y, Math.hypot(v.x, v.z))),
      })
      if (r.index > gateIndex) score += crossing(g, prior, p).distance <= g.radius * 0.35 ? 150 : 100
      capture.sample(s)
      if (Math.abs(s.time - 4) < 1e-6) mid = { speed: p.speed, pos: vec(p), q: rot(p) }
    }
    assert.equal(r.index, course.gates.length)
    assert.ok(r.stars > 0)
    if (j === 1) assert.equal(r.stars, 3)
    assert.equal(r.points, score + Math.round(10 * (course.targets[2] - r.time)))
    assert.equal(s.king, -1)
    const before = readGhost(course)
    const saved = saveGhost(course, capture.finish(r.time))
    assert.equal(saved, !before || before.time > r.time)
    const run = readGhost(course)
    assert.equal(run.splits.length, r.index)
    assert.equal(run.splits.at(-1), run.time)
    assert.equal(run.j, saved ? j : before.j)
    if (saved) {
      const pos = vec(p),
        q = rot(p)
      sampleGhost(run, 4, pos, q)
      assert.ok(pos.distanceTo(mid.pos) < 0.1)
      assert.ok(q.angleTo(mid.q) < 0.001)
      sampleGhost(run, 4.025, pos, q)
      assert.ok(Math.abs(pos.distanceTo(mid.pos) - mid.speed * 0.025) < 0.5)
    }
  }
}
assert.equal(disk.size, 30)
const reload = await import('./ghost.js?reload')
for (const c of [0, 1, 2].flatMap(circuit)) assert.equal(reload.readGhost(c).time, readGhost(c).time)
const timeout = start(0)
timeout.time = timeout.trial.course.targets[2]
raceStep(timeout, {})
assert.equal(timeout.trial.done, 'Tempo esgotado')
assert.equal(timeout.trial.stars, 0)
const crash = start(0)
crash.time = 1
Object.assign(crash.planes[0], { x: 0, y: 151, z: 1670, speed: 180 })
for (let i = 0; i < 330; i++) raceStep(crash, { gas: 1 })
assert.equal(crash.trial.done, 'Impacto')
assert.equal(crash.trial.stars, 0)
console.log('30 courses, 150 flights, scoring, boundaries, timeout and impact OK')
