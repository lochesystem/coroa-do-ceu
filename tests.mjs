import assert from 'node:assert/strict'
import { step, create, pilot, dist, spawn, vec } from './sim.js'
import { Vector3 } from 'three'
for (let j = 0; j < airframes.length; j++)
  for (let i = 0; i < 8; i++) {
    let s = create(false, false, false),
      p = (s.planes[i] = pilot(i, j, 'A'))
    for (let k = 0; k < 60 * 30 && s.king < 0; k++) step(s, { [i]: { gas: 0.84 } })
    assert.equal(p.deaths, 0, 'Impacto ' + i + ' ' + j)
    assert.equal(s.king, i, 'Não capturou ' + i + ' ' + j)
  }
console.log('40 decolagens OK')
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
  step(s, [{ gas: 0.84, roll: 0.43, free: false }])
  assert.ok(vec(p).length() < 4000)
  if (k < 17999) assert.equal(s.win, -1)
}
assert.equal(s.win, 0)
console.log('300 s / 18.000 passos OK')
import { probes, move, rot, dir, track, ground, solid, roll } from './sim.js'
for (let j = 0; j < airframes.length; j++) {
  for (let axis of ['roll', 'pitch'])
    for (let sign of [1, -1]) {
      let a = Object.assign(pilot(0, j, 'Acrobacia'), { age: 9, x: 0, y: 1450, z: 0, speed: 190 })
      // Follow the actual arc instead of assuming instantaneous constant rates.
      let arc = 0,
        inverted = false,
        vertical = false
      const basis = () => new Vector3(0, 1, 0).applyQuaternion(rot(a))
      for (let i = 0; i < 1200 && arc < 2 * Math.PI; i++) {
        const before = rot(a),
          last = axis === 'roll' ? basis() : track(a)
        move(a, { gas: 0.93, soft: true, [axis]: sign }, 1 / 60)
        const next = axis === 'roll' ? basis() : track(a)
        assert.ok(before.angleTo(rot(a)) < 0.07)
        arc += Math.atan2(
          last.clone().cross(next)[axis === 'roll' ? 'z' : 'x'] * (axis === 'roll' ? -sign : sign),
          last.dot(next),
        )
        inverted ||= basis().y < -0.99
        vertical ||= dir(a).y * sign > 0.99
      }
      assert.ok(inverted && arc >= 2 * Math.PI && (axis === 'roll' || vertical), [j, axis, sign, arc].join())
    }
}
console.log('20 giros e loops contínuos OK')
for (const x of [-1400, -1360])
  for (let j = 0; j < airframes.length; j++) {
    const s = create(false, false, false),
      a = (s.planes[0] = pilot(0, j, 'Teste'))
    Object.assign(a, { x, y: 350, z: 1450, speed: 190, age: 10 })
    s.time = 1
    for (let i = 0; i < 350 && !a.dead; i++) step(s, [{ gas: 1 }])
    assert.equal(a.dead, 5)
    assert.equal(s.events.at(-1).extra, 'Impacto')
    assert.ok(probes[j].some(([u, v, w]) => solid({ x: a.x + u, y: a.y + v, z: a.z + w })))
    if (x === -1360)
      assert.ok(
        probes[j].some(([x, y, z]) => ground(a.x + x, a.z + z) >= a.y + y),
        'Contato real com a encosta',
      )
    for (let i = 0; i < 301; i++) step(s, [{}])
    assert.equal(a.dead, 0)
    assert.equal(a.q, null)
  }
assert.ok(!solid({ x: 404, y: 240, z: 1650 }), 'vão entre as pernas da torre')
assert.ok(solid({ x: 404, y: 240, z: 1671 }))
assert.ok(solid({ x: 200, y: 194, z: 1667 }))
assert.ok(!solid({ x: 200, y: 194, z: 1650 }))
assert.ok(!solid({ x: 0, y: 120, z: 1650 }))
assert.ok(solid({ x: 0, y: 245, z: 0 }))
console.log('Encosta, retorno, ponte e arco OK')

import { airframes } from './sim.js'
import { readFileSync } from 'node:fs'
for (let j = 0; j < airframes.length; j++) {
  const { tip, engine } = airframes[j]
  for (const prefix of ['Jet', 'Cabin']) {
    const bytes = readFileSync('assets/' + prefix + j + '.glb')
    assert.equal(bytes.readUInt32LE(8), bytes.length)
    const gltf = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)))
    const nodes = gltf.nodes.map((n) => n.name)
    assert.ok(nodes.includes(prefix + j))
    if (prefix === 'Cabin') {
      for (const [name, pivot] of [
        ['Grip', [0.345, -0.535, -0.323]],
        ['Power', [-0.375, -0.403, -0.28]],
      ]) {
        const actual = gltf.nodes.find((node) => node.name === name).translation
        assert.ok(pivot.every((v, i) => Math.abs(v - actual[i]) < 1e-6))
      }
      for (const mesh of gltf.meshes) {
        for (const { attributes } of mesh.primitives) {
          for (const channel of ['TEXCOORD_0', 'COLOR_0']) {
            assert.equal(gltf.accessors[attributes[channel]].count, gltf.accessors[attributes.POSITION].count)
          }
        }
      }
    } else {
      const mx = Math.max(
        ...gltf.meshes[0].primitives.map((p) => gltf.accessors[p.attributes.POSITION].max[0]),
      )
      assert.ok(Math.abs(mx - tip[0]) < 0.25)
      assert.ok(engine[2] > 0 && (j !== 4 || engine[2] === 2.1))
    }
  }
  // Wing touches the bridge tower while the aircraft centre clears it.
  let s = create(false, false, false),
    a = (s.planes[0] = pilot(0, j, 'Asa'))
  Object.assign(a, { age: 10, x: 391.5 - tip[0] + 0.2, y: 250, z: 1673 - tip[2], speed: 190 })
  s.time = 1
  step(s, [{ gas: 0.84 }])
  assert.equal(a.dead, 5)
}
console.log('10 GLBs, pivôs e colisão lateral das cinco aeronaves OK')

import { gunzipSync } from 'node:zlib'
import { heights, stride, spacing } from './sim.js'
const raw = gunzipSync(readFileSync('assets/bay/Relevo.bin'))
const n = raw.readUInt32LE(0),
  faces = raw.readUInt32LE(4),
  indices = []
assert.equal(raw.length, 8 + 8 * n + 6 * faces)
for (let i = 0; i < n; i++) {
  let u = raw.readUInt16LE(8 + i * 8),
    v = raw.readUInt16LE(10 + i * 8)
  indices.push(v * stride + u)
  assert.equal(raw.readFloatLE(12 + i * 8), heights[v * stride + u])
}
for (let i = 0; i < faces; i++) {
  const a = Array.from({ length: 3 }, (_, j) => indices[raw.readUInt16LE(8 + 8 * n + 6 * i + 2 * j)])
  const expected = a.map((k) => heights[k]).reduce((x, y) => x + y) / 3
  const x = (a.reduce((v, k) => v + (k % stride), 0) * spacing) / 3 - 3600,
    z = (a.reduce((v, k) => v + Math.floor(k / stride), 0) * spacing) / 3 - 3600
  assert.ok(Math.abs(ground(x, z) - Math.max(0, expected)) < 1e-6)
}
console.log(n, 'vértices e', faces, 'triângulos do Blender alinhados com o servidor')
for (let j = 0; j < airframes.length; j++)
  for (let y of [88, 151, 218]) {
    let s = create(false, true, false),
      a = (s.planes[0] = pilot(0, j, 'Ponte'))
    s.time = 1
    Object.assign(a, { y, z: 1860, x: 0, speed: 175, age: 10 })
    for (let k = 0; k < 150 && !a.dead && a.z >= 1510; k++) step(s, [{ gas: 0.97 }])
    assert.equal(a.deaths, y === 151 ? 1 : 0)
    if (y !== 151) assert.ok(a.z < 1510)
  }
console.log('15 voos sob, contra e sobre a ponte OK')

const { ocean, level } = await import('./ocean.js')
const { ships } = await import('./sim.js')
const OceanThree = await import('three')
const seaScene = new OceanThree.Scene()
const setSea = ocean(seaScene)
const patrol = ships.map(([x, z]) => {
  const boat = new OceanThree.Object3D()
  boat.position.set(x, 0, z)
  return boat
})
const eye = new OceanThree.Vector3()
for (let i = 0; i < 480; i++) {
  const time = i / 24
  eye.set(i * 2, 90, -i * 4)
  setSea(time, eye, patrol)
  assert.equal(seaScene.children[0].material.uniforms.centre.value.y, eye.z)
  for (const b of patrol) {
    assert.ok(Math.abs(b.position.y) < 3)
    assert.ok(Math.abs(b.rotation.z) < 0.36 && Math.abs(b.rotation.x) < 0.2)
    assert.ok(Math.abs(b.position.y - level(b.position.x, b.position.z, time)) < 2.6)
  }
}
console.log('Mar OK • 6 barcos, 480 instantes, grade móvel')
for (let j = 0; j < airframes.length; j++) {
  for (const angle of [-180, -90, -30, 30, 90, 180]) {
    let a = Object.assign(pilot(0, j, 'Teste'), { age: 7, x: 0, y: 1100, z: 0, speed: 190 })
    const dt = Math.abs(angle) / roll[j] / 60
    for (let i = 0; i < 120; i++) move(a, { roll: Math.sign(angle) * 0.5, gas: 0.89 }, dt)
    // Residual roll decays after release. Gravity still curves the trajectory.
    for (let i = 0; i < 120; i++) move(a, { gas: 0.89 }, 1 / 60)
    assert.ok(Math.abs(a.omega) < 0.001)
    assert.ok(
      Math.abs(Math.cos(a.bank) - Math.cos((angle * Math.PI) / 180)) < 0.055,
      [j, angle, a.bank].join(),
    )
    assert.ok(a.y < 1100 && a.vy < 0)
  }
  let a = Object.assign(pilot(0, j, 'Teste'), { age: 7, x: 0, y: 1100, z: 0, speed: 190 })
  for (let i = 0; i < 180; i++) move(a, { turbo: true, gas: 1 }, 1 / 60)
  assert.equal(a.nitro, 0)
  assert.ok(a.speed > 279)
  move(a, { turbo: true }, 1 / 60)
  assert.ok(!a.turbo)
  for (let i = 0; i < 545; i++) move(a, { gas: 1 }, 1 / 60)
  assert.equal(a.nitro, 1)
  a.boost = 2
  move(a, { turbo: true, gas: 1 }, 1 / 60)
  assert.equal(a.nitro, 1)
}
console.log('30 inclinações sem recentralização, 5 turbos e recargas OK')
