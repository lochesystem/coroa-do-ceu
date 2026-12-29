import assert from 'node:assert/strict'
import { step, create, pilot, dist, spawn, vec } from './sim.js'
import { Vector3 } from 'three'
for (let j = 0; j < 4; j++)
  for (let i = 0; i < 8; i++) {
    let s = create(false, false, false),
      p = (s.planes[i] = pilot(i, j, 'A'))
    for (let k = 0; k < 60 * 30 && s.king < 0; k++) step(s, { [i]: { gas: 0.84 } })
    assert.equal(p.deaths, 0, 'Impacto ' + i + ' ' + j)
    assert.equal(s.king, i, 'Não capturou ' + i + ' ' + j)
  }
console.log('32 decolagens OK')
for (let mode of [false, true]) {
  let s = create(mode, false, false)
  s.time = 12
  s.king = 0
  s.left = 73
  let p = (s.planes[0] = pilot(0, 0, 'A')),
    q = (s.planes[1] = pilot(1, 2, 'B'))
  Object.assign(p, { age: 9, hp: 6, x: 0, y: 640, z: 0 })
  Object.assign(q, { age: 9, x: 0, y: 640, z: 200 })
  s.shots.push({ x: 0, y: 640, z: 17, k: 1, v: new Vector3(0, 0, -1), life: 1, target: -1 })
  step(s, {})
  assert.equal(s.king, 1)
  assert.equal(Math.ceil(s.left), mode ? 73 : 300)
  assert.equal(p.dead, 5)
  for (let k = 0; k < 301; k++) step(s, { 1: { gas: 1 } })
  assert.equal(p.dead, 0)
  assert.equal(p.hp, 85)
  assert.ok(dist(p, spawn(0)) < 3)
}
console.log('Último tiro, relógios e retorno OK')
let s = create(false, false, false)
s.king = 0
s.time = 1
let p = (s.planes[0] = pilot(0, 0, 'A'))
Object.assign(p, { y: 950, x: 0, z: 0, speed: 180, age: 8 })
for (let k = 0; k < 18000; k++) {
  step(s, [{ gas: 0.84, roll: 0.43 }])
  assert.ok(vec(p).length() < 4000)
  if (k < 17999) assert.equal(s.win, -1)
}
assert.equal(s.win, 0)
console.log('300 s / 18.000 passos OK')
import { move, rot, dir, ground, solid, roll } from './sim.js'
for (let j = 0; j < 4; j++) {
  for (let axis of ['roll', 'pitch'])
    for (let sign of [1, -1]) {
      let a = Object.assign(pilot(0, j, 'Acrobacia'), { age: 9, x: 0, y: 1450, z: 0, speed: 190 })
      let duration = (2 * Math.PI) / (axis === 'roll' ? (roll[j] * Math.PI) / 180 : (roll[j] / 135) * 1.14)
      let n = Math.ceil(duration * 15) * 4
      for (let i = 1; i <= n; i++) {
        let before = rot(a)
        move(a, { gas: 0.93, soft: true, [axis]: sign }, duration / n)
        assert.ok(before.angleTo(rot(a)) < 0.05)
        if (i === n / 2) assert.ok(new Vector3(0, 1, 0).applyQuaternion(rot(a)).y < -0.999)
        if (axis === 'pitch' && i === n / 4) assert.ok(dir(a).y * sign > 0.999)
      }
      assert.ok(rot(a).angleTo(rot(pilot(0, j, 'Ref'))) < 0.001)
    }
}
console.log('16 giros e loops contínuos OK')
for (let j = 0; j < 4; j++) {
  const s = create(false, false, false),
    a = (s.planes[0] = pilot(0, j, 'Teste'))
  Object.assign(a, { x: -1400, y: 350, z: 1450, speed: 190, age: 10 })
  s.time = 1
  for (let i = 0; i < 350 && !a.dead; i++) step(s, [{ gas: 1 }])
  assert.equal(a.dead, 5)
  assert.equal(s.events.at(-1).extra, 'Impacto')
  assert.ok(ground(a.x, a.z - 8) > a.y || ground(a.x, a.z) > a.y - 0.8)
  for (let i = 0; i < 301; i++) step(s, [{}])
  assert.equal(a.dead, 0)
  assert.equal(a.q, null)
}
assert.ok(solid({ x: 404, y: 240, z: 1650 }))
assert.ok(!solid({ x: 0, y: 120, z: 1650 }))
assert.ok(solid({ x: 0, y: 245, z: 0 }))
console.log('Encosta, retorno, ponte e arco OK')
