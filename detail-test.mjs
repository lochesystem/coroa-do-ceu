import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Box3, Vector3 } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { distantHull, supplyMarks } from './flight-detail.js'
import { create, pilot, step } from './sim.js'
import { prepare } from './battle.js'
for (let j = 0; j < 4; j++) {
  const file = Uint8Array.from(readFileSync('assets/Jet' + j + '.glb'))
  const { scene } = await new GLTFLoader().parseAsync(file.buffer, '')
  const far = distantHull(scene)
  const a = new Box3().setFromObject(scene, true),
    b = new Box3().setFromObject(far, true)
  assert.ok(a.min.distanceTo(b.min) < 0.25 && a.max.distanceTo(b.max) < 0.25)
  assert.ok(far.geometry.attributes.normal.array.every(Number.isFinite))
  let src = 0
  scene.traverse((o) => {
    if (o.isMesh) src += o.geometry.index.count
  })
  assert.ok(far.geometry.index.count < src)
  console.log('Jet', j, src / 3, far.geometry.index.count / 3)
}
assert.equal(supplyMarks().index.count / 3, 496)
// Fixed firing lane. Reset positions each tick, retain timers and weapon state.
function lane(veteran, distance) {
  const s = create(false, false, false)
  const p = (s.planes[0] = pilot(0, 0, 'Bot', true)),
    q = (s.planes[1] = pilot(1, 1, 'Pilot'))
  prepare(s, 'squad')
  s.veteran = veteran
  s.time = 12
  for (let i = 0; i < 600; i++) {
    Object.assign(p, { age: 10, x: 0, y: 650, z: distance, yaw: 0, pitch: 0, bank: 0, speed: 160 })
    Object.assign(q, { age: 10, x: 0, y: 650, z: 0, speed: 160, yaw: 0 })
    step(s, {})
    if (!veteran && i < 32) assert.equal(p.fired, 0)
    s.shots = []
  }
  return p.fired
}
for (const d of [450, 800]) {
  const casual = lane(false, d),
    veteran = lane(true, d)
  console.log(d, 'm • casual', casual, 'veterano', veteran)
  assert.ok(veteran > casual)
  assert.ok(d === 450 ? casual > 0 : casual === 0)
}
