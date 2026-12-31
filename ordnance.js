import * as T from 'three'
import { airframes, rot, vec, dir } from './sim.js'

const forward = new T.Vector3(0, 0, -1)
function batch(root, shape, material, capacity) {
  const mesh = new T.InstancedMesh(shape, material, capacity)
  mesh.frustumCulled = false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.count = 0
  root.add(mesh)
  return mesh
}

export function ordnance(scene, model, bloom) {
  const root = new T.Group(),
    pen = new T.Object3D()
  scene.add(root)
  const basic = (options) => new T.MeshBasicMaterial(options)
  const luminous = { transparent: true, depthWrite: false, blending: T.AdditiveBlending }
  const shell = model.getObjectByProperty('isMesh', true)
  const missiles = batch(
    root,
    shell.geometry,
    new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.37,
      metalness: 0.34,
      side: T.DoubleSide,
    }),
    16,
  )
  const taper = new T.CylinderGeometry(1, 0.045, 1, 7).rotateX(-Math.PI / 2)
  const core = batch(root, taper, basic({ color: 0xfff6c5 }), 192)
  const hot = batch(
    root,
    taper,
    basic({ transparent: true, depthWrite: false, side: T.BackSide, opacity: 0.82, color: 0xff5011 }),
    192,
  )
  const quad = new T.PlaneGeometry()
  const halos = batch(
    root,
    quad,
    basic({ ...luminous, map: bloom, color: 0xff8224, side: T.DoubleSide }),
    200,
  )
  const smoke = batch(
    root,
    quad,
    basic({
      transparent: true,
      map: bloom,
      opacity: 0.35,
      depthWrite: false,
      color: 0xe2e8e9,
      side: T.DoubleSide,
    }),
    384,
  )
  const batches = [missiles, core, hot, halos, smoke]
  const add = (mesh) => {
    if (mesh.count >= mesh.instanceMatrix.count) return
    pen.updateMatrix()
    mesh.setMatrixAt(mesh.count++, pen.matrix)
  }
  function glow(at, size, eye, mesh = halos) {
    if (at.distanceToSquared(eye) < size * size * 0.86) return
    pen.position.copy(at)
    pen.lookAt(eye)
    pen.scale.setScalar(size)
    add(mesh)
  }
  function streak(at, direction, radius, length) {
    pen.quaternion.setFromUnitVectors(forward, direction)
    pen.position.copy(at).addScaledVector(direction, -length * 0.5)
    pen.scale.set(radius, radius, length)
    add(core)
    pen.scale.set(radius * 2.18, radius * 2.18, length * 1.06)
    add(hot)
  }
  const exhaust = new Map(),
    flares = new Map()
  let stamp = -1
  const sparks = []
  function draw(data, eye, t, inside, me) {
    root.visible = !!data
    if (!data || t - stamp > 0.22) {
      exhaust.clear()
      sparks.length = 0
      flares.clear()
      if (!data) return
    }
    stamp = t
    for (const b of batches) b.count = 0
    for (const m of data.shots) {
      const d = vec(m.v).normalize(),
        pos = vec(m)
      const distance = pos.distanceTo(eye)
      if (m.m) {
        pen.position.copy(pos)
        pen.quaternion.setFromUnitVectors(forward, d)
        pen.scale.setScalar(1)
        add(missiles)
        const tail = pos.clone().addScaledVector(d, -3.61)
        const flame = 4 + 0.48 * Math.sin(t * 93 + m.k)
        streak(tail, d, 0.278, flame)
        glow(tail, 3.6, eye)
        glow(tail.clone().addScaledVector(d, -1.5), 2.6, eye)
        // Track the launcher, not the changing index in the shot array.
        let path = exhaust.get(m.k)
        if (!path) exhaust.set(m.k, (path = []))
        const last = path.at(-1)
        if (!last || last.point.distanceToSquared(tail) > 17) {
          if (last && last.point.distanceToSquared(tail) > 10000) path.length = 0
          path.push({ point: tail, time: t })
        }
      } else {
        if (distance < 4) continue
        const len = Math.min(19, Math.max(1, (1.23 - m.life) * (m.speed ?? 900)), distance * 0.64)
        const radius = Math.min(0.27, 0.072 + distance * 0.00115)
        streak(pos, d, radius, len)
        glow(pos, radius * 11, eye)
        if (m.life > 1.174) {
          const p = data.planes[m.k]
          if (!p || p.dead || p.out) continue
          const side = pos.clone().sub(p).applyQuaternion(rot(p).invert()).x < 0 ? -1 : 1
          const key = p.i * 2 + (side > 0 ? 1 : 0)
          if (!flares.has(key)) flares.set(key, { side, p, life: m.life })
        }
      }
    }
    for (const { side, p, life } of flares.values()) {
      const shape = airframes[p.j],
        own = inside && p.i === me
      const muzzle = new T.Vector3(side * shape.gun, -0.25, -shape.nose - 0.35).applyQuaternion(rot(p)).add(p)
      const strength = T.MathUtils.smoothstep(life, 1.174, 1.23)
      glow(muzzle, (own ? 1.55 : 4.6) * strength, eye)
      const d = dir(p)
      streak(muzzle.clone().addScaledVector(d, 2 * strength), d, 0.09 * strength, 2 * strength)
    }
    flares.clear()
    for (const [key, path] of exhaust) {
      while (path.length && t - path[0].time > 0.71) path.shift()
      if (!path.length) exhaust.delete(key)
      for (const { point, time } of path) {
        const age = t - time
        if (age < 0.018) continue
        const size = (3.4 + age * 13) * (1 - T.MathUtils.smoothstep(age, 0.37, 0.71))
        if (point.distanceToSquared(eye) < 225) continue
        glow(point, size, eye, smoke)
      }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const a = sparks[i],
        age = t - a.time
      if (age > a.life) {
        sparks.splice(i, 1)
        continue
      }
      const fade = 1 - age / a.life
      const at = a.origin.clone().addScaledVector(a.d, age * a.speed)
      at.y -= age * age * 20
      if (at.distanceToSquared(eye) > 36) streak(at, a.d, 0.118 * fade, 4.4 * fade)
    }
    for (const b of batches) {
      b.visible = b.count > 0
      if (b.visible) b.instanceMatrix.needsUpdate = true
    }
  }
  draw.impact = (point, t) => {
    for (let i = 0; i < 11 && sparks.length < 72; i++)
      sparks.push({
        origin: vec(point),
        time: t,
        d: new T.Vector3().randomDirection(),
        speed: 39 + Math.random() * 65,
        life: 0.12 + 0.17 * Math.random(),
      })
  }
  return draw
}
