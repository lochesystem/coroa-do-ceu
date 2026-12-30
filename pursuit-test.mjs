import assert from 'node:assert/strict'
import { create, pilot, step, dir, vec } from './sim.js'
import { pursuit } from './pursuit.js'

function scenario(j = 0) {
  const s = create(false, false, false)
  s.time = 20
  const assist = pursuit()
  const [p, q, r] = [0, 1, 2].map(
    (i) =>
      (s.planes[i] = {
        ...pilot(i, j, 'pilot' + i),
        x: i === 1 ? 115 : 0,
        y: i === 1 ? 950 : 900,
        z: [1800, 1350, 1050][i],
        yaw: 0,
        bank: i ? 0 : (j * Math.PI) / 2,
        speed: 200,
        age: 8,
        protect: false,
      }),
  )
  p.miss = 1
  p.item = 1
  function tick(toggle = false, extra = {}) {
    const c = { gas: 0.8, roll: 0, yaw: 0, pitch: 0, aim: true, ...extra }
    assist.update(s, p, c, 1 / 60, toggle)
    step(s, [c, { gas: 0.8 }, { gas: 0.8 }])
    return c
  }
  return { s, p, q, r, tick, assist }
}
for (let j = 0; j < 4; j++) {
  const { s, p, q, tick } = scenario(j)
  for (let i = 0; i < 140; i++) {
    const c = tick(i === 0, { use: i === 0 })
    assert.equal(c.follow, 1)
    assert.equal(c.gas, 0.8)
  }
  assert.ok(dir(p).dot(vec(q).sub(p).normalize()) > 0.99)
  assert.equal(p.item, -1)
  assert.ok(p.shield > 0)
  assert.equal(p.lock, 1)
  assert.equal(p.target, 1)
  assert.equal(s.shots.length, 0)
  tick(false, { aim: false })
  assert.equal(p.miss, 0)
  assert.equal(s.shots[0].target, 1)
}
for (const mode of ['manual', 'toggle', 'dead', 'short', 'lost', 'behind']) {
  const { p, q, s, tick, assist } = scenario()
  for (let i = 0; i < (mode === 'short' ? 12 : 130); i++) tick(i === 0)
  if (mode === 'dead') q.dead = 3
  if (mode === 'lost') q.z -= 1800
  if (mode === 'behind') q.z = p.z + 100
  const c = tick(mode === 'toggle', { aim: false, roll: mode === 'manual' ? 0.5 : 0 })
  if (mode !== 'short') {
    assert.equal(assist.id, -1)
    assert.ok(c.cancel)
  }
  assert.equal(p.miss, 1)
  assert.equal(s.shots.length, 0)
}
{
  const { p, q, r, tick, assist } = scenario()
  q.protect = true
  r.out = true
  tick(true)
  assert.equal(assist.id, -1)
  p.speed = 50
  tick(true)
  assert.equal(assist.id, -1)
}
console.log('Pursuit, utility and missile controls OK')
