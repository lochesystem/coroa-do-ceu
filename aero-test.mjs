import assert from 'node:assert/strict'
import { pilot, move, rot, dir, track, max, dist } from './sim.js'
import { coefficient } from './aero.js'
function run(p, t, c = {}, hz = 60) {
  for (let i = 0; i < Math.round(t * hz); i++) {
    move(p, { free: true, gas: 175 / max[p.j], ...c }, 1 / hz)
    assert.ok(Number.isFinite(p.y + p.speed + p.load))
    assert.ok(Math.abs(rot(p).length() - 1) < 1e-6)
  }
  return p
}
assert.ok(coefficient(0.28) > coefficient(0.35))
for (let j = 0; j < 4; j++) {
  const start = (bank = 0, pitch = 0, speed = 175) => ({
    ...pilot(0, j, 'Test'),
    age: 8,
    y: 1200,
    z: 0,
    speed,
    bank,
    pitch,
  })
  const level = run(start(), 4)
  assert.ok(Math.abs(level.y - 1200) < 0.01 && Math.abs(level.speed - 175) < 0.01)
  const knife = run(start(-Math.PI / 2), 1 / 60)
  assert.ok(Math.abs(knife.vy * 60 + 9.80665) < 0.01 && knife.vx > 0)
  const inv = run(start(Math.PI), 1 / 60)
  assert.ok(Math.abs(inv.vy * 60 + 19.6133) < 0.01)
  const turn = run(start(-Math.PI / 3), 2)
  assert.ok(turn.x > 10 && turn.y < 1193)
  const dive = run(start(0, -0.6), 2),
    climb = run(start(0, 0.6), 2)
  assert.ok(dive.speed > 180 && climb.speed < 170)
  const pull = run(start(), 0.25, { pitch: 0.75 })
  assert.ok(dir(pull).y > track(pull).y && pull.load > 2 && pull.speed < 175)
  const released = run({ ...pull }, 0.2)
  assert.ok(released.alpha > 0 && released.alpha < pull.alpha && released.vy > pull.vy)
  const low = run(start(0, 0, 35), 0.2, { gas: 0 })
  assert.ok(low.stall && low.vy < 0)
  run(low, 3, { gas: 1 })
  assert.ok(!low.stall && low.speed > 90)
  const apex = run(start(0, Math.PI / 2, 15), 4, { gas: 0 })
  assert.ok(apex.vy < 0 && apex.y < 1200, [j, apex.vy, apex.y].join())
  const path = (hz) => run(run(start(), 1, { roll: 0.5, pitch: 0.3 }, hz), 1, {}, hz)
  assert.ok(dist(path(60), path(120)) < 1.5)
  const park = run(pilot(0, j, 'manual'), 8, { manual: true, gas: 0 })
  assert.ok(park.y === 124 && park.speed === 0)
}
console.log(
  '4 jets: level, knife-edge, inverted, bank, energy, inertia, stall, vertical apex, 60/120Hz, runway OK',
)
