import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { Quaternion, Vector3 } from 'three'
import { airframes } from './sim.js'
import { actuators, pose, checkSurfaces } from './controls-airframe.js'
for (let j = 0; j < airframes.length; j++) {
  const file = readFileSync('assets/Jet' + j + '.glb')
  const { scene } = await new GLTFLoader().parseAsync(
    file.buffer.slice(file.byteOffset, file.byteOffset + file.length),
    '',
  )
  const copy = scene.clone(),
    q = new Quaternion(),
    drive = actuators(j)
  const node = (name) => scene.getObjectByName(name)
  const roll = j === 3 ? 'Elevon' : 'Aileron'
  const state = drive(q, 0, -1, { roll: 1, pitch: 0, yaw: 1 })
  pose(scene, state)
  assert.ok(node(roll + 'R').quaternion.x < 0 && node(roll + 'L').quaternion.x > 0)
  for (const side of ['L', 'R']) {
    assert.ok(node('Rudder' + side).quaternion.y > 0)
    assert.ok(node('Flap' + side).quaternion.x > 0)
  }
  assert.equal(copy.getObjectByName('RudderR').quaternion.y, 0)
  for (let i = 1; i <= 120; i++) pose(scene, drive(q, 190, -1 + i / 60, { roll: 0, pitch: 1, yaw: 0 }))
  const fans = scene.children.filter((o) => o.userData.fan)
  assert.equal(fans.length, [1, 2, 4, 2, 2][j])
  for (const fan of fans) {
    assert.ok(Math.abs(fan.quaternion.z) > 0.01)
    if (fan.name.startsWith('RotorAft')) {
      const [x, y, z] = airframes[j].engine
      assert.ok(Math.abs(Math.abs(fan.position.x) - x) < 1e-5)
      assert.ok(Math.abs(fan.position.y - y) < 1e-5)
      assert.ok(z > fan.position.z && z - fan.position.z < 0.13)
    }
  }
  assert.ok(state.flap < 0.01 && state.bank < 0.001)
  assert.ok(node(j === 3 ? 'ElevonR' : 'ElevatorR').quaternion.x < 0)
  if (!j) assert.ok(node('CanardR').quaternion.x > 0)
  for (let i = 0; i < 90; i++) {
    checkSurfaces(scene, i / 10)
    scene.traverse((o) => {
      if (!o.userData.hinge) return
      const a = new Vector3(...o.userData.hinge)
      assert.ok(Math.abs(a.length() - 1) < 1e-5)
      assert.ok(a.distanceTo(a.clone().applyQuaternion(o.quaternion)) < 1e-5)
    })
  }
  const other = actuators(j)
  other(q, 170, 0)
  q.setFromAxisAngle(new Vector3(0, 0, 1), -0.05)
  assert.ok(other(q, 170, 0.04).bank > 0)
  assert.equal(other(q, 170, -1).bank, 0)
}
console.log('5 jets • hinge axes, roll, pitch, yaw, flap speed, replay seek and clone isolation OK')
