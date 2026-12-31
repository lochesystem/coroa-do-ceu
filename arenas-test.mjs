import assert from 'node:assert/strict'
import { terrainField, side, cell } from './arenas.js'
import { ground, solid, clear, create, step, pilot } from './sim.js'
import { landscape } from './landscape.js'
import * as T from 'three'

assert.equal(create(false, false, false, 55).arena, 0)
assert.ok(solid({ x: 0, y: 151, z: 1650 }))
for (const id of [1, 2]) {
  const mesh = landscape(id, new T.MeshStandardMaterial())
  const pos = mesh.geometry.attributes.position
  const ix = mesh.geometry.index.array
  assert.equal(pos.count, side ** 2)
  for (let i = 0; i < ix.length; i += 3) {
    const center = new T.Vector3()
    for (let j = 0; j < 3; j++) center.add(new T.Vector3().fromBufferAttribute(pos, ix[i + j]))
    center.multiplyScalar(1 / 3)
    assert.ok(Math.abs(ground(center.x, center.z, id) - Math.max(0, center.y)) < 0.0001)
  }
  const field = terrainField(id),
    hi = field.indexOf(Math.max(...field))
  const peak = { x: (hi % side) * cell - 3600, y: field[hi] - 5, z: Math.floor(hi / side) * cell - 3600 }
  assert.ok(solid(peak, [], id))
  assert.ok(!solid({ ...peak, y: peak.y + 15 }, [], id))
  assert.ok(!clear({ ...peak, y: peak.y - 70 }, { ...peak, y: peak.y + 70 }, [], id))
  assert.ok(!solid({ x: 0, y: 151, z: 1650 }, [], id))
  const scene = create(false, false, true, id)
  for (let a of [...scene.boxes, scene.crown]) assert.ok(!solid(a, [], id))
  for (let j = 0; j < 5; j++) {
    const s = create(false, false, false, id)
    for (let i = 0; i < 8; i++) s.planes[i] = pilot(i, j, 'P')
    const cmd = s.planes.map(() => ({ gas: 0.84, free: true }))
    for (let i = 0; i < 500; i++) step(s, cmd)
    for (const p of s.planes) assert.ok(!p.deaths && p.speed > 130, 'takeoff ' + [id, j, p.i])
  }
  for (let i = 0; i < 1800; i++) step(scene, [])
  assert.ok(scene.events.some((e) => e.t === 'crown') || scene.king >= 0)
  console.log('Arena', id, ix.length / 3, 'triangles, 40 launches, terrain, crown, crates and AI OK')
}
assert.ok(solid({ x: 0, y: 151, z: 1650 }))
