import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as T from 'three'
import { nearestBay, workshop, shutterOpening } from './workshop.js'
import { spawn, vec, airframes } from './sim.js'

const assets = {}
const gltf = await new GLTFLoader().parseAsync(gunzipSync(readFileSync('assets/bay/Workshop.bin')).buffer, '')
gltf.scene.traverse((o) => {
  if (o.isMesh) assets[o.name] = o
})
// Rendering is covered in-browser. Exercise the real scene transforms without a DOM.
const ctx = new Proxy(
  {
    createImageData: (w, h) => ({ data: new Uint8Array(w * h * 4) }),
    createRadialGradient: () => ({ addColorStop() {} }),
  },
  { get: (o, k) => o[k] ?? (() => {}) },
)
globalThis.document = {
  createElement: () => ({
    cloneNode() {
      return this
    },
    getContext() {
      return ctx
    },
  }),
}
const scene = new T.Scene(),
  update = workshop(scene, assets),
  group = scene.children[0]
const parts = (name) => group.children.find((o) => o.isInstancedMesh && o.geometry === assets[name].geometry)
const transform = (name, i) => {
  const m = new T.Matrix4()
  parts(name).getMatrixAt(i, m)
  assert.ok(m.elements.every(Number.isFinite))
  return m
}
const width = Math.max(...airframes.map((a) => a.tip[0]))
for (let id = 0; id < 8; id++) {
  const eye = vec(spawn(id))
  assert.equal(nearestBay(eye), id)
  update(eye, null, id, id % 4, 0, 0, false)
  assert.equal(group.rotation.y, spawn(id).yaw)
  assert.equal(group.visible, true)
  assert.equal(assets.Lift.visible, false)
  assert.equal(parts('Vest').count, 6)
  const wand = transform('Wand', 0),
    boot = transform('Boot', 4)
  for (let i = 0; i < 48; i++) {
    update(eye, null, id, id % 4, i * 0.25, 1, false)
    for (const name of ['Vest', 'Boot', 'Wand', 'Fan', 'Cart'])
      for (let k = 0; k < parts(name).count; k++) {
        const x = transform(name, k).elements[12]
        assert.ok(Math.abs(x) > width + 0.35, name + ' on runway')
      }
  }
  assert.ok(!wand.equals(transform('Wand', 0)))
  assert.ok(!boot.equals(transform('Boot', 4)))
  update(eye, null, id, id % 4, 10, 0, true, new T.Object3D())
  assert.ok(assets.Lift.visible)
}
assert.equal(update(new T.Vector3(0, 300, 0), null, 0, 0, 0, 0, false), 0)
assert.equal(group.visible, false)
console.log('8 hangars, 4 liveries, crew motion, centre clearance and distance culling OK')

const { cargo } = await import('./service-art.js')
const supply = cargo()
for (const name of ['Cart', 'Gantry', 'Vest', 'Sleeve', 'Thigh', 'Boot', 'Glove', 'Helmet', 'Supply']) {
  const obj = name === 'Supply' ? supply : assets[name]
  const { uv, position } = obj.geometry.attributes
  assert.equal(obj.material.map, supply.material.map)
  assert.equal(uv.count, position.count)
  assert.ok(uv.array.every((x) => x > 0 && x < 1))
  for (let i = 0; i < obj.geometry.index.count; i += 3) {
    const tile = (j) => {
      const v = obj.geometry.index.getX(i + j)
      return Math.floor(uv.getX(v) * 4) + 4 * Math.floor(uv.getY(v) * 2)
    }
    assert.ok(tile(0) === tile(1) && tile(0) === tile(2), name + ' crosses atlas tiles')
  }
}
console.log('Shared crew and crate textures, UV limits and triangle seams OK')

for (const seconds of [-3, -2.4, -1.8, -1.2, -0.6, 0]) {
  const opening = shutterOpening(seconds)
  assert.equal(opening, shutterOpening(30, -seconds))
  update(vec(spawn(0)), null, 0, 0, seconds, opening, false)
  assert.equal(parts('Wand').material.emissive.getHex(), seconds < 0 ? 0xff3914 : 0x3affba)
}
assert.equal(shutterOpening(-2.4), 0)
assert.equal(shutterOpening(-1.2), 0.5)
assert.ok(shutterOpening(-1.8) < 0.25 && shutterOpening(-0.6) > 0.75)
assert.equal(shutterOpening(0), 1)
assert.equal(shutterOpening(10), 1)
