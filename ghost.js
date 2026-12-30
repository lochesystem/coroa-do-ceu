import { actuators, pose as moveSurfaces } from './controls-airframe.js'
import * as T from 'three'
import { airframes, rot } from './sim.js'

// One pose every three physics ticks. Positions in decimetres, signed unit quaternions.
const hz = 20,
  stride = 7
export function recorder(course, j) {
  const data = new Int16Array((Math.ceil(course.targets[2] * hz) + 2) * stride)
  const splits = []
  let count = 0
  return {
    sample(s) {
      const p = s.planes[0],
        r = s.trial
      if (s.time < -1e-7 || p.dead || r.crash != null) return
      if (splits.length < r.index) splits.push(r.split)
      if (s.time * hz + 1e-6 < count) return
      const i = count++ * stride
      data[i] = Math.round(p.x * 10)
      data[i + 1] = Math.round(p.y * 10)
      data[i + 2] = Math.round(p.z * 10)
      const q = rot(p)
      data[i + 3] = Math.round(q.x * 32767)
      data[i + 4] = Math.round(q.y * 32767)
      data[i + 5] = Math.round(q.z * 32767)
      data[i + 6] = Math.round(q.w * 32767)
    },
    finish(time) {
      const bytes = new Uint8Array(data.buffer, 0, count * stride * 2)
      let raw = ''
      for (let i = 0; i < bytes.length; i += 8192) raw += String.fromCharCode(...bytes.subarray(i, i + 8192))
      return { j, time, splits, poses: btoa(raw) }
    },
  }
}
const key = (c) => 'coroa-ghost-v1-' + c.key
const session = new Map()
export function readGhost(course) {
  try {
    const run = session.get(course.key) ?? JSON.parse(localStorage.getItem(key(course)))
    if (
      !run ||
      !airframes[run.j] ||
      !(run.time > 0 && run.time <= course.targets[2] + 1e-6) ||
      run.splits.length !== course.gates.length ||
      !run.splits.every(Number.isFinite)
    )
      return null
    const data = new Int16Array(Uint8Array.from(atob(run.poses), (c) => c.charCodeAt(0)).buffer)
    if (data.length % stride || Math.abs(data.length / stride - 1 - run.time * hz) > 1.01) return null
    return { ...run, data }
  } catch {
    return null
  }
}
export function saveGhost(course, run) {
  if (readGhost(course)?.time <= run.time) return false
  session.set(course.key, run)
  try {
    localStorage.setItem(key(course), JSON.stringify(run))
    return true
  } catch {
    return 'session'
  }
}
const end = new T.Vector3(),
  nextQ = new T.Quaternion()
function pose(data, i, p, q) {
  p.set(data[i], data[i + 1], data[i + 2]).multiplyScalar(0.1)
  q.set(data[i + 3], data[i + 4], data[i + 5], data[i + 6]).normalize()
}
export function sampleGhost(run, time, p, q) {
  const u = Math.max(0, Math.min(time * hz, run.data.length / stride - 1)),
    i = Math.floor(u)
  pose(run.data, i * stride, p, q)
  if (u === i) return
  pose(run.data, (i + 1) * stride, end, nextQ)
  p.lerp(end, u - i)
  q.slerp(nextQ, u - i)
}
export function ghostView(scene) {
  const root = new T.Group(),
    body = new T.Group()
  const surface = new T.MeshPhongMaterial({
    color: 0x72eeff,
    emissive: 0x15538f,
    transparent: true,
    depthWrite: false,
  })
  const edge = new T.MeshBasicMaterial({
    color: 0x65ffff,
    transparent: true,
    depthWrite: false,
    wireframe: true,
  })
  const steps = 32
  const geometry = new T.BufferGeometry(),
    coords = new T.BufferAttribute(new Float32Array(steps * 4 * 3), 3)
  coords.setUsage(T.DynamicDrawUsage)
  const colors = [],
    indices = []
  for (let k = 0; k < steps; k++) {
    for (let a = 0; a < 4; a++) colors.push(0.12, 0.91, 1, (1 - k / (steps - 1)) ** 1.6)
    if (k) for (const i of [4 * k, 4 * k + 2]) indices.push(i - 4, i - 3, i, i, i - 3, i + 1)
  }
  geometry.setAttribute('position', coords)
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 4))
  geometry.setIndex(indices)
  const ribbon = new T.Mesh(
    geometry,
    new T.MeshBasicMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  )
  ribbon.frustumCulled = false
  ribbon.material.forceSinglePass = true
  scene.add(root)
  root.add(body, ribbon)
  root.visible = false
  const pos = new T.Vector3(),
    q = new T.Quaternion(),
    v = new T.Vector3(),
    lateral = new T.Vector3(),
    forward = new T.Vector3()
  let jet = -1,
    controls
  return (run, time, player, models) => {
    root.visible = !!run && time >= 0 && time <= run.time
    if (!root.visible) return
    if (jet !== run.j) {
      jet = run.j
      controls = actuators(jet)
      body.clear()
      for (const material of [surface, edge]) {
        const copy = models[jet].clone()
        copy.traverse((o) => {
          if (o.isMesh) o.material = material
        })
        body.add(copy)
      }
    }
    sampleGhost(run, time, body.position, body.quaternion)
    sampleGhost(run, time + (time < 0.05 ? 0.05 : -0.05), pos, q)
    const angles = controls(body.quaternion, body.position.distanceTo(pos) * 20, time)
    for (const copy of body.children) moveSurfaces(copy, angles)
    const fade = T.MathUtils.smoothstep(body.position.distanceTo(player), 6, 24)
    surface.opacity = 0.48 * fade
    edge.opacity = 0.22 * fade
    body.visible = fade > 0
    const tip = airframes[jet].tip
    const span = Math.min(1.3, Math.max(0, (body.position.distanceTo(player) - 13) / 370))
    for (let k = 0; k < steps; k++) {
      sampleGhost(run, time - (span * k) / (steps - 1), pos, q)
      const width = (1 - k / steps) * 0.92 * fade * T.MathUtils.smoothstep(pos.distanceTo(player), 10, 30)
      forward.set(0, 0, -1).applyQuaternion(q)
      for (let a = 0; a < 4; a++) {
        v.set((a < 2 ? -1 : 1) * tip[0], tip[1], tip[2])
          .applyQuaternion(q)
          .add(pos)
        lateral.subVectors(v, player).cross(forward).normalize()
        v.addScaledVector(lateral, a % 2 ? width : -width)
        coords.setXYZ(k * 4 + a, v.x, v.y, v.z)
      }
    }
    coords.needsUpdate = true
  }
}
