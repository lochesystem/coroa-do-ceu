import { dress } from './service-art.js'
import * as T from 'three'
import { paintBay, liveries } from './hangar-art.js'
import { swatch } from './finishes.js'
import { spawn } from './sim.js'
const floor = -2.762
const pi = Math.PI
const offsets = Array.from({ length: 8 }, (_, i) => spawn(i))
export function nearestBay(eye) {
  let nearest = -1,
    d = 146 ** 2
  offsets.forEach((v, i) => {
    const r = (eye.x - v.x) ** 2 + (eye.z - v.z) ** 2 + (eye.y - v.y) ** 2
    if (r < d) {
      nearest = i
      d = r
    }
  })
  return nearest
}
// Finish before throttle input can move the plane, even on a full-power launch.
export function shutterOpening(time, dead = 0) {
  return T.MathUtils.smoothstep(dead > 0 ? -dead : time, -2.4, 0)
}
function panels(parent) {
  const paints = ['deck', 'door', 'wall'].map(paintBay)
  const plane = new T.PlaneGeometry()
  const materials = paints.map(({ map }, i) => {
    const relief = swatch(i === 0 ? 'tread' : 'brushed').normalMap.clone()
    relief.repeat.set(24, i ? 12 : 38)
    relief.needsUpdate = true
    return new T.MeshStandardMaterial({
      map,
      normalMap: relief,
      normalScale: new T.Vector2(0.19, 0.19),
      roughness: i ? 0.58 : 0.69,
      metalness: i ? 0.24 : 0.17,
      emissiveMap: map,
      emissive: 0xffffff,
      emissiveIntensity: i ? 0.37 : 0.17,
    })
  })
  function panel(i, x, y, z, w, h, rx, ry) {
    const obj = new T.Mesh(plane, materials[i])
    obj.position.set(x, y, z)
    obj.scale.set(w, h, 1)
    obj.rotation.set(rx, ry, 0)
    parent.add(obj)
    return obj
  }
  panel(0, 0, floor, 3, 52, 76, -pi / 2, 0)
  panel(2, 0, 9.5, 41, 59, 25, 0, pi)
  for (const s of [-1, 1]) for (const z of [-15, 22]) panel(2, 28.38 * s, 9.8, z, 37, 25, 0, (-s * pi) / 2)
  const shutter = panel(1, 0, 10, -31.4, 44.6, 23, 0, 0)
  const black = new T.MeshBasicMaterial({ color: 0x081320 })
  const backing = new T.Mesh(plane, black)
  backing.position.z = -0.03
  shutter.add(backing)
  backing.scale.set(66 / 44.6, 27 / 23, 1)
  return { shutter, paint: (j) => paints.forEach((p) => p.repaint(j)) }
}
// At most one detailed hangar is resident. Static offshore silhouettes remain visible at range.
export function workshop(scene, assets) {
  for (const part of ['Cart', 'Gantry', 'Vest', 'Sleeve', 'Thigh', 'Boot', 'Glove', 'Helmet'])
    dress(assets[part])
  const root = new T.Group()
  scene.add(root)
  const { paint, shutter } = panels(root)
  root.add(assets.Gantry, assets.Strips, assets.Lift, assets.LiftLight)
  assets.LiftLight.material = assets.LiftLight.material.clone()
  assets.Strips.material = assets.Strips.material.clone()
  assets.Wand.material = assets.Wand.material.clone()
  const materials = {}
  function batch(name, n) {
    const m = new T.InstancedMesh(assets[name].geometry, assets[name].material, n)
    m.frustumCulled = false
    root.add(m)
    materials[name] = m
    return m
  }
  const temp = new T.Object3D(),
    mat = new T.Matrix4(),
    body = new T.Matrix4(),
    joint = new T.Matrix4(),
    wrist = new T.Matrix4()
  function place(name, i, parent, x, y, z, rx = 0, ry = 0, rz = 0, size = 1) {
    temp.position.set(x, y, z)
    temp.rotation.set(rx, ry, rz, 'YXZ')
    temp.scale.setScalar(size)
    temp.updateMatrix()
    if (parent) temp.matrix.premultiply(parent)
    const m = materials[name]
    m.setMatrixAt(i, temp.matrix)
    m.instanceMatrix.needsUpdate = true
    if (name === 'Vest') return body.copy(temp.matrix)
    if (name === 'Thigh' || name === 'Sleeve') return joint.copy(temp.matrix)
    if (name === 'Glove') return wrist.copy(temp.matrix)
  }
  const fan = batch('Fan', 6)
  batch('Cart', 8)
  const shadows = document.createElement('canvas')
  shadows.width = shadows.height = 128
  const c = shadows.getContext('2d'),
    soft = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  soft.addColorStop(0, '#000310ed')
  soft.addColorStop(0.6, '#01061586')
  soft.addColorStop(1, '#01061500')
  c.fillStyle = soft
  c.fillRect(0, 0, 128, 128)
  const shade = new T.InstancedMesh(
    new T.PlaneGeometry().rotateX(-pi / 2),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(shadows), transparent: true, depthWrite: false }),
    23,
  )
  shade.frustumCulled = false
  root.add(shade)
  function shadow(i, x, z, w, h) {
    mat.makeScale(w, 1, h).setPosition(x, floor + 0.016, z)
    shade.setMatrixAt(i, mat)
    shade.instanceMatrix.needsUpdate = true
  }
  const crew = 6
  for (const name of ['Vest', 'Helmet', 'Sleeve', 'Glove', 'Baton', 'Wand', 'Thigh', 'Boot']) {
    const obj = batch(
      name,
      ['Vest', 'Helmet'].includes(name) ? crew : ['Baton', 'Wand'].includes(name) ? 4 : 2 * crew,
    )
    obj.instanceMatrix.setUsage(T.DynamicDrawUsage)
  }
  // Each worker has separate shoulder, elbow, hip, knee and neck transforms.
  // Local lamp haloes and light reflected by the floor, without a fullscreen pass.
  const glowMap = shade.material.map
  const gleam = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      map: glowMap,
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    }),
    10,
  )
  const bright = shadows.cloneNode()
  const brightCtx = bright.getContext('2d')
  brightCtx.fillStyle = 'white'
  brightCtx.fillRect(0, 0, 128, 128)
  brightCtx.globalCompositeOperation = 'destination-in'
  brightCtx.drawImage(shadows, 0, 0)
  gleam.material.map = new T.CanvasTexture(bright)
  gleam.frustumCulled = false
  root.add(gleam)
  const tint = new T.Color()
  function lamps(j) {
    const accent = liveries[j][1]
    assets.LiftLight.material.emissive.set(accent)
    assets.Strips.material.emissive.set(accent).multiplyScalar(0.48)
    for (let i = 0; i < 10; i++) {
      const side = i % 2 ? 1 : -1,
        k = Math.floor(i / 2)
      temp.position.set(
        side * [22.18, 15.95, 15.95, 18, 18][k],
        [8, 17.34, 17.34, floor + 0.026, floor + 0.026][k],
        [-31.64, -30.6, -19.6, -25, -6][k],
      )
      temp.scale.set([4, 14, 14, 14, 14][k], [28, 2.6, 2.6, 12, 12][k], 1)
      temp.rotation.set(k >= 3 ? -pi / 2 : 0, 0, 0)
      temp.updateMatrix()
      gleam.setMatrixAt(i, temp.matrix)
      gleam.setColorAt(
        i,
        tint.set(k === 1 || k === 2 ? '#ffe4ac' : accent).multiplyScalar(k >= 3 ? 0.24 : 0.34),
      )
    }
    gleam.instanceMatrix.needsUpdate = true
    gleam.instanceColor.needsUpdate = true
  }
  function person(i, x, z, yaw, t, walk, signal) {
    const wave = Math.sin(t)
    const body = place(
      'Vest',
      i,
      null,
      x,
      floor + (i < 2 ? 1.01 : 0) + 0.931 + 0.036 * walk * Math.abs(wave),
      z,
      0.03 * walk,
      yaw,
      0.024 * wave,
      1.06,
    )
    shadow(i, x, z, i < 2 ? 4.2 : 1.42, i < 2 ? 2.74 : 1.05)
    place('Helmet', i, body, 0, 0.558, 0, 0.028 * wave, 0.29 * Math.sin(t * 0.48))
    for (let k = 0; k < 2; k++) {
      const s = k ? 1 : -1,
        n = i * 2 + k,
        step = s * walk * wave
      const thigh = place('Thigh', n, body, 0.099 * s, -0.006, 0, -0.49 * step - 0.075, 0, s * 0.087)
      place('Boot', n, thigh, 0, -0.424, 0, 0.095 + 0.57 * walk * Math.max(0, s * Math.cos(t)))
      const pointing = i < 2
      const angle = signal ? 1.27 + Math.sin(t) * 0.5 : 2.52 + 0.17 * Math.sin(t)
      const arm = place(
        'Sleeve',
        n,
        body,
        s * 0.22,
        0.43,
        0,
        pointing ? -0.18 : 0.51 * step,
        0,
        s * (pointing ? angle : 0.15),
      )
      const lower = place(
        'Glove',
        n,
        arm,
        0,
        -0.28,
        0,
        pointing ? -0.11 : -0.29,
        0,
        pointing ? s * (signal ? 0.51 : 1.13) : 0,
      )
      if (pointing) {
        place('Baton', n, lower, 0, 0, 0)
        place('Wand', n, lower, 0, 0, 0)
      }
    }
  }
  function kit(j) {
    paint(j)
    lamps(j)
    let n = 0
    // Outboard service cradles leave the runway and both wingtip envelopes clear.
    for (const s of [-1, 1]) {
      for (let k = 0; k < 4; k++) {
        let x = s * [13.8, 20.5, 18.8, 17][k],
          z = [-10, -22, 4, 20][k]
        place('Cart', n, null, x, floor, z, 0, -s * (0.24 + k * 0.51))
        shadow(6 + n, x, z, 4.8, 2.8)
        n++
      }
    }

    const sets = [
      [
        [-20, -15, 1.13],
        [20, -15, 1.13],
      ],
      [
        [-19, -16, 0.98],
        [-14, -19, 0.93],
        [19, -16, 0.98],
        [14, -19, 0.93],
      ],
      [
        [-17, -20, 1.43],
        [17, -20, 1.43],
        [-20, 10, 1.24],
        [20, 10, 1.24],
      ],
      [
        [-20, -14, 0.85],
        [-15, -20, 0.85],
        [-20, 10, 0.85],
        [20, -14, 0.85],
        [15, -20, 0.85],
        [20, 10, 0.85],
      ],
      [[-18, -18, 1.56], [18, -18, 1.56]],
    ]
    fan.count = sets[j].length
    for (let k = 0; k < 6; k++) {
      const [x, z, size] = sets[j][k] ?? [0, 0, 0]
      if (size) place('Fan', k, null, x, floor, z, 0, -Math.sign(x) * (0.35 + j * 0.21), 0, size)
      shadow(14 + k, x, z, 7 * size, 7 * size)
    }
  }
  let current = -1
  return (eye, planes, slot, jet, t, opening, display, aircraft) => {
    const id = nearestBay(eye)
    root.visible = id >= 0
    if (id < 0) return 0
    const p = offsets[id],
      j = id === slot ? jet : (planes?.[id]?.j ?? id % 4)
    root.position.copy(p)
    root.rotation.y = p.yaw
    if (current !== j) {
      kit(j)
      current = j
    }
    assets.Lift.visible = assets.LiftLight.visible = display
    const x = display ? aircraft.position.x : 0
    if (display)
      for (const lift of [assets.Lift, assets.LiftLight]) {
        lift.position.set(x, floor, 0)
        lift.rotation.y = aircraft.rotation.y
      }
    shadow(20, x, 0, display ? 16 : 12, display ? 14 : 9)
    // Contact shadows on the turntable follow the displayed aircraft when rotated.
    shade.count = display ? 23 : 21
    if (display) {
      for (const i of [0, 1]) {
        mat.makeRotationY(aircraft.rotation.y)
        mat.scale(temp.scale.set(i ? 10 : 3.8, 1, i ? 3.4 : 10))
        mat.setPosition(x, floor + 0.33, 0)
        shade.setMatrixAt(21 + i, mat)
      }
    }
    const open = slot === id ? opening : 1
    shutter.visible = open < 1
    shutter.position.y = 8.65 + open * 28
    const go = open >= 1 || display
    materials.Wand.material.color.set(go ? 0x11ffff : 0xff8953)
    materials.Wand.material.emissive.set(go ? 0x3affba : 0xff3914)
    for (let k = 0; k < 2; k++) {
      const s = k ? 1 : -1
      person(k, s * 9.35, -18, -s * 0.48, t * 4.3, 0, go)
      const a = t * 0.44 + k * pi
      person(
        2 + k,
        s * (14.6 + 3.55 * Math.sin(a)),
        -13.3,
        ((s * pi) / 2) * Math.tanh(Math.cos(a) * 6),
        t * 6.8 + k,
        Math.min(1, 2 * Math.abs(Math.cos(a))),
        false,
      )
      const b = t * 0.235 + k * 2.3
      person(
        4 + k,
        display ? (k ? 12.3 : -4.65) : s * 15.8,
        display ? 1 + 2.3 * Math.sin(2 * b) : 2 + 7 * Math.sin(b),
        pi * 0.5 * (1 - Math.tanh(Math.cos(b) * 6)),
        t * 6 + k,
        Math.min(1, 2 * Math.abs(Math.cos(b))),
        false,
      )
    }
    return T.MathUtils.smoothstep(115 - eye.distanceTo(root.position), 0, 70)
  }
}
