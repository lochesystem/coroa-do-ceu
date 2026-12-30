import assert from 'node:assert/strict'
import * as T from 'three'
import { wakes, pressure } from './wake.js'
import { ordnance } from './ordnance.js'
import { pilot, ground } from './sim.js'
import { level } from './ocean.js'
const p = { ...pilot(0, 1, 'Vega'), x: 0, y: 7, z: 2210, speed: 220 }
assert.equal(ground(p.x, p.z), 0)
assert.ok(pressure({ ...p, speed: 320 }, 0) > pressure(p, 0))
assert.ok(pressure(p, 0) > pressure({ ...p, y: 36 }, 0))
for (const a of [{ speed: 45 }, { y: 62 }, { dead: 2 }, { out: true }, { x: -1400, z: -500 }]) {
  assert.equal(pressure({ ...p, ...a }, 0), 0)
}
const world = new T.Scene()
const wake = wakes(world, { centre: { value: new T.Vector2(0, 2100) } }, '')
for (let i = 0; i < 100; i++)
  wake(
    Array.from({ length: 8 }, (_, j) => ({ ...p, i: j, x: j * 5, z: 2400 - i * 3.6 })),
    i / 60,
    level,
  )
const [foam, spray] = world.children
assert.ok(foam.visible && spray.visible && spray.geometry.instanceCount > 0)
assert.ok(foam.geometry.drawRange.count <= foam.geometry.index.count)
assert.ok(foam.geometry.attributes.position.array.every(Number.isFinite))
assert.ok(spray.geometry.attributes.at.array.every(Number.isFinite))
for (let i = 100; i < 195; i++) wake([{ ...p, y: 124 }], i / 60, level)
assert.ok(!foam.visible && !spray.visible)
const draw = ordnance(world, new T.Mesh(new T.SphereGeometry()), null)
const eye = new T.Vector3(0, 100, 50)
let m = { x: 0, y: 100, z: 0, v: { x: 0, y: 0, z: -1 }, k: 0, m: true, life: 6 }
draw({ shots: [m, { ...m, m: false, life: 1.2 }], planes: [p] }, eye, 1, false, 0)
const [missile, tracer] = world.children.at(-1).children
assert.equal(missile.count, 1)
assert.ok(tracer.count >= 2)
draw.impact(m, 1)
draw({ shots: [], planes: [p] }, eye, 1.05, false, 0)
assert.equal(missile.count, 0)
assert.ok(tracer.count > 0)
draw(null, eye, 2, false, 0)
assert.ok(!world.children.at(-1).visible)
console.log('Rasante, terreno, 8 aeronaves, rastro, dispersão, tiros e impacto OK')
