import assert from 'node:assert/strict'
import { courses, beginTrial, raceStep, grade, crossing } from './trials.js'
import { create, spawn, vec, rot, pilot, dist, solid, clamp } from './sim.js'

function start(i, j = 0) {
  const s = create(false, true, false)
  s.planes[0] = pilot(0, j, 'A')
  beginTrial(s, i)
  assert.equal(s.planes.filter((p) => !p.out).length, 1)
  assert.equal(dist(s.planes[0], spawn(0)), 0)
  assert.equal(s.time, -3)
  return s
}
assert.equal(courses.length, 10)
for (const course of courses) {
  let prev = vec(spawn(0))
  for (const g of course.gates) {
    for (let j = 0; j <= 200; j++) assert.ok(!solid(prev.clone().lerp(g, j / 200)), course.name)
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
  for (let j = 0; j < 4; j++) {
    const s = start(course.i, j),
      p = s.planes[0],
      r = s.trial
    while (!r.done && s.time < 200) {
      const g = course.gates[r.index],
        v = vec(g).sub(p).applyQuaternion(rot(p).invert())
      raceStep(s, {
        free: true,
        gas: 1,
        yaw: clamp(5 * Math.atan2(v.x, -v.z)),
        pitch: clamp(5 * Math.atan2(v.y, Math.hypot(v.x, v.z))),
      })
    }
    assert.equal(r.index, course.gates.length)
    assert.ok(r.stars > 0)
    if (j === 1) assert.equal(r.stars, 3)
    assert.equal(r.points, 150 * r.index + Math.round(10 * (course.targets[2] - r.time)))
    assert.equal(s.king, -1)
  }
}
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
console.log('10 courses, 40 flights, scoring, boundaries, timeout and impact OK')
