import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { weather, density, wind, wakeStrength, obscured, banks } from './weather.js'
import { pilot, create, step, move, groundVelocity, spawn, dist } from './sim.js'
import { Vector3 } from 'three'
import { cloudscape } from './cloudscape.js'
import { Scene } from 'three'

const raw = gunzipSync(readFileSync('assets/bay/Clouds3D.bin'))
assert.equal(raw.length, 80 * 48 * 160 * 2)
const scene = new Scene(),
  air = cloudscape(scene, raw, true)
const sea = () => 0
const w = weather(0),
  point = { x: -170, y: 620, z: -855 + w.z }
assert.ok(density(point, w) > 0.8)
assert.ok(obscured({ ...point, z: point.z + 330 }, { ...point, z: point.z - 320 }, 0, 0))
assert.ok(!obscured(point, { ...point, z: point.z + 80 }, 0, 0))
for (let arena = 0; arena < 3; arena++)
  for (let t = 0; t <= 360; t += 4) {
    const w = weather(t, arena)
    for (let i = 0; i < 8; i++) assert.ok(density(spawn(i), w) < 0.07)
    for (const [x, y, z, , , mist] of banks) {
      if (!mist) continue
      const mid = { x: x + w.x, y, z: z + w.z }
      assert.ok(density(mid, w) > 0.08 && density(mid, w) < 0.18)
      assert.ok(density(mid, w, false) > 0.4)
      assert.ok(!obscured({ ...mid, z: mid.z + 325 }, { ...mid, z: mid.z - 325 }, t, arena))
    }
    const eye = new Vector3(point.x + w.x, 620, -855 + w.z)
    const inside = air.update(t, eye, arena)
    assert.ok(Math.abs(inside - density(eye, w)) < 1e-7)
    const g = scene.children[0].geometry
    const k = g.attributes.centerR
    assert.ok(
      Array.from({ length: g.instanceCount }, (_, i) => i).some(
        (i) => Math.hypot(k.getX(i) - eye.x, k.getZ(i) - eye.z) < 0.01,
      ),
    )
  }
assert.equal(scene.children.length, 1)
const jet = (j) => ({ ...pilot(0, j, 'A'), ...point, speed: 175, age: 40, tookControl: true, weatherTime: 0 })
const heavy = jet(2),
  light = jet(0)
wind(light, 0, 0, sea)
wind(heavy, 0, 0, sea)
assert.ok(Math.abs(light.wy) > Math.abs(heavy.wy))
const flat = { ...light, y: 200 },
  ridge = { ...flat }
wind(flat, 0, 0, sea)
wind(ridge, 0, 0, (x) => 80 + 0.4 * (x - flat.x))
assert.ok(ridge.wy > flat.wy)
const leader = [{ i: 1, x: 0, y: 900, z: 0, f: new Vector3(0, 0, -1) }]
assert.equal(wakeStrength({ i: 0, x: 0, y: 900, z: 50 }, leader), 1)
for (const x of [50, -50]) assert.equal(wakeStrength({ i: 0, x, y: 900, z: 50 }, leader), 0)
assert.equal(wakeStrength({ i: 0, x: 0, y: 900, z: -50 }, leader), 0)
for (let j = 0; j < 4; j++) {
  const p = jet(j),
    q = { ...p, weatherTime: null }
  const before = new Vector3(p.x, p.y, p.z)
  move(p, { gas: 0.85 }, 1 / 60)
  assert.ok(
    groundVelocity(p)
      .multiplyScalar(1 / 60)
      .add(before)
      .distanceTo(p) < 1e-6,
  )
  const remote = JSON.parse(JSON.stringify(p))
  for (let i = 0; i < 240; i++) for (const a of [p, remote, q]) move(a, { gas: 0.85 }, 1 / 60)
  assert.deepEqual(p, remote)
  assert.ok(dist(p, q) > 5)
}
// An obstructed sight line prevents acquisition, not the flight of an existing projectile.
const s = create(false, false, false)
s.time = 0
s.planes[0] = { ...jet(1), z: point.z + 310, miss: 1, protect: false }
s.planes[1] = { ...jet(1), i: 1, z: point.z - 310, protect: false }
step(s, [{ aim: true, gas: 0.8 }, { gas: 0.8 }])
assert.equal(s.planes[0].target, -1)
for (const p of s.planes) p.y = 1950
step(s, [{ aim: true, gas: 0.8 }, { gas: 0.8 }])
assert.equal(s.planes[0].target, 1)
console.log(banks.length, 'banks, runway, density, drift, wake, updraft, prediction and lock OK')
