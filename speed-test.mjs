import assert from 'node:assert/strict'
import { create, pilot, step, move, shotSpeed, jets } from './sim.js'
for (const [j, name] of jets.entries()) {
  for (const hz of [60, 120]) {
    const p = Object.assign(pilot(0, j, name), { age: 10, y: 700, z: 3100, speed: 100 })
    const fly = (seconds, turbo) => {
      for (let i = 0; i < seconds * hz; i++) move(p, { gas: 1, turbo }, 1 / hz)
    }
    fly(7, false)
    assert.equal(Math.round(p.speed * 3.6), 1700)
    const z = p.z
    fly(2.9, true)
    assert.equal(Math.round(p.speed * 3.6), 5100)
    assert(p.turbo && z - p.z > 3400)
    for (const missile of [true, false]) assert(shotSpeed(p.speed, missile) > p.speed)
    console.log(name, hz, 'Hz', Math.round(z - p.z), 'm em 2,9 s de nitro')
    p.z = 2000
    fly(1 / hz, false)
    assert(p.speed > 1300 && p.speed < 5100 / 3.6)
    fly(3.5, false)
    assert.equal(Math.round(p.speed * 3.6), 1700)
  }
  for (const y of [88, 151, 218]) {
    const s = create(false, true, false)
    s.time = 1
    const p = (s.planes[0] = Object.assign(pilot(0, j, name), {
      age: 10,
      x: 0,
      y,
      z: 1860,
      speed: 5100 / 3.6,
    }))
    for (let i = 0; i < 16 && !p.dead; i++) step(s, [{ gas: 1, turbo: true, fire: true }])
    assert.equal(p.deaths, y === 151 ? 1 : 0)
    if (!p.dead) assert(p.z < 1510 && s.shots.length && s.shots.every((m) => m.z < p.z))
  }
}
// A head-on pass crosses between ticks even though the final position is behind the bullet origin.
{
  const s = create(false, true, false)
  s.time = 10
  const p = (s.planes[0] = Object.assign(pilot(0, 0, 'A'), {
    age: 10,
    x: 0,
    y: 900,
    z: 10,
    speed: 5100 / 3.6,
  }))
  s.planes[1] = Object.assign(pilot(1, 1, 'B'), { age: 10, x: 0, y: 900, z: -800 })
  const { Vector3 } = await import('three')
  s.shots.push({
    x: 0,
    y: 900,
    z: 0,
    v: new Vector3(0, 0, 1),
    k: 1,
    speed: shotSpeed(p.speed),
    life: 1,
    target: -1,
  })
  const hp = p.hp
  step(s, [{ gas: 1, turbo: true }])
  assert.equal(p.hp, hp - 6)
}
