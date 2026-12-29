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
