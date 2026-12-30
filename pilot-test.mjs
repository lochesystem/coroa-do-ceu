import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { Group, Vector3, Ray, Box3 } from 'three'
import { freePalm, flightGlove } from './pilot.js'
import { tour, center, home } from './inspection.js'

const file = readFileSync('assets/Pilot.glb')
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(file).buffer, '')
const controls = [1, -1].map((sign) => {
  const glove = new Group(),
    arm = new Group()
  const animate = flightGlove(scene, glove, arm)
  const update = (t, s, touch, held = false, power = false) => {
    animate(sign, t, s, touch, held, power, false, 1)
    glove.updateMatrixWorld(true)
    arm.updateMatrixWorld(true)
  }
  update(0, 0, 0)
  const fingers = Array.from({ length: 4 }, (_, i) => glove.getObjectByName('Digit' + i + '_2'))
  const thumb = glove.getObjectByName('Thumb2')
  const pos = (o) => o.getWorldPosition(new Vector3())
  const start = fingers.map(pos),
    a = pos(thumb)
  update(1, 0, 0)
  assert.ok(start[0].distanceTo(pos(fingers[0])) > 0.035)
  assert.ok(start[1].distanceTo(pos(fingers[1])) < 0.001)
  update(0, 1, 1)
  for (let i = 1; i < 4; i++) assert.ok(start[i].distanceTo(pos(fingers[i])) > 0.028)
  assert.ok(pos(thumb).distanceTo(a) > 0.012)
  for (const power of [true, false]) {
    update(0.5, 1, 0.5, true, power)
    const bounds = new Box3().setFromObject(glove, true)
    assert.ok(bounds.getSize(new Vector3()).length() < 0.29)
    assert.ok(arm.position.distanceTo(new Vector3(0.038 * sign, -0.003, 0.098)) < 0.001)
  }
  return { update, fingers, thumb }
})
const before = controls[0].fingers[0].quaternion.clone()
controls[1].update(0, 0, 0)
assert.ok(before.angleTo(controls[0].fingers[0].quaternion) < 1e-6)
const walk = tour(),
  forward = new Vector3(0, 0, -1)
const pointing = (a, r = 4) =>
  new Ray(home.clone(), new Vector3(Math.sin(a) * r, 0, Math.cos(a) * r).add(center).sub(home).normalize())
assert.equal(walk.drag('R', true, true, pointing(0, 6)).holding, false)
for (const h of ['L', 'R']) {
  assert.ok(walk.drag(h, true, true, pointing(0)).holding)
  assert.equal(walk.drag(h === 'L' ? 'R' : 'L', true, true, pointing(0)).holding, false)
  let arc = 0
  for (let i = 1; i <= 180; i++) arc += walk.drag(h, true, false, pointing((i * Math.PI) / 90)).delta
  assert.ok(Math.abs(arc - 2 * Math.PI) < 0.00001)
  assert.ok(!walk.drag(h, false, false, pointing(0)).holding)
}
for (let i = 0; i < 300; i++) walk.move(0, -1, -1, 1, forward, 1 / 60)
assert.ok(walk.position.z < 3200 && walk.position.y <= 133)
assert.ok(Math.abs(walk.yaw + Math.PI / 6) < 1e-6)
walk.reset()
assert.ok(walk.position.equals(home) && walk.yaw === 0)
console.log(
  'Finger isolation, mirroring, sleeve anchors, 360° drag with both triggers, snap turn and return OK',
)

// Emulate two mirrored Touch grips, with an independently twisted pointing ray.
for (const sign of [-1, 1]) for (const roll of [-1.5, 0, 1.5]) {
  const origin = new Group(), grip = new Group(), aim = new Group(), hand = new Group()
  origin.rotation.y = 0.7
  origin.position.set(-0.2, 0.1, 0.03)
  grip.position.set(sign * 0.25, -0.3, -0.4)
  aim.rotation.set(-0.2, sign * 0.42, roll, 'YXZ')
  const expected = origin.quaternion.clone().multiply(aim.quaternion)
  grip.quaternion.copy(aim.quaternion)
  grip.rotateX(0.67)
  aim.rotateZ(0.36)
  freePalm(hand, origin, grip, aim, sign)
  assert.ok(hand.quaternion.angleTo(expected) < 1e-6)
  const center = new Vector3(0.046 * sign, 0, 0.024)
  assert.ok(hand.localToWorld(center).distanceTo(origin.localToWorld(grip.position.clone())) < 1e-6)
}
console.log('Free palm alignment, independent roll and recentering OK')
