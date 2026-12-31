import { Vector3 as V, Quaternion, Euler, MathUtils } from 'three'

// SI, body forward -Z. Tuned fictional airframes, not measured flight polars.
export const fleetDynamics = [
  // mass kg, wing m², aspect ratio, response s, peak forward acceleration m/s²
  [3650, 23, 5.4, 0.095, 65],
  [5600, 28, 4.2, 0.135, 76],
  [9200, 55, 6.1, 0.245, 49],
  [4900, 31, 3.8, 0.165, 60],
  [10900, 61, 5.8, 0.27, 46],
]
const G = 9.80665,
  rho = 1.225,
  limit = MathUtils.clamp
export const topSpeed = 1700 / 3.6
export const motion = (p) => (p.vx == null ? null : new V(p.vx, p.vy, p.vz))
export function storeVelocity(p, v) {
  p.vx = v.x
  p.vy = v.y
  p.vz = v.z
  p.speed = v.length()
}
export function coefficient(alpha) {
  const a = Math.abs(alpha)
  return Math.sign(alpha) * (a <= 0.28 ? 5.4 * a : 1.512 * Math.max(0.28, 1 - 4 * (a - 0.28)))
}
export function advanceAir(p, c, dt, attitude, authority, desired, burn) {
  const [mass, area, aspect, tau, accel] = fleetDynamics[p.j]
  const speed = p.speed
  const v = motion(p) ?? new V(0, 0, -speed).applyQuaternion(attitude)
  const path = v.lengthSq() > 0.0001 ? v.normalize() : new V(0, 0, -1).applyQuaternion(attitude)
  // Parallel transport the wing frame with the velocity. Never reconstruct
  // heading from Euler angles at a loop's poles.
  const body = new V(0, 0, -1).applyQuaternion(attitude)
  const frame = new Quaternion().setFromUnitVectors(body, path).multiply(attitude)
  const bank = limit(c.roll || 0, -1, 1)
  if (Math.abs(bank) > 0.88) p.acro = true
  if (Math.abs(bank) < 0.09) p.acro = false
  const direct = c.free !== false || p.acro
  const side = new V(1, 0, 0).applyQuaternion(frame).y
  const rate = authority * (direct ? -bank : limit((-bank * (c.soft ? 0.72 : 1.13) - side) * 4, -1, 1))
  const response = 1 - Math.exp(-dt / tau)
  const angle = rate * dt + (p.omega - rate) * tau * response
  p.omega += (rate - p.omega) * response
  frame.multiply(new Quaternion().setFromAxisAngle(new V(0, 0, 1), angle))
  const up = new V(0, 1, 0).applyQuaternion(frame)
  const right = new V(1, 0, 0).applyQuaternion(frame)
  const horizontal = Math.hypot(path.x, path.z)
  const qS = (0.5 * rho * speed * speed * area) / mass
  const stick = limit(c.pitch || 0, -1, 1)
  const rudder = limit(c.yaw || 0, -1, 1)
  if (bank || stick || rudder) p.tookControl = true
  // Trim offsets wing incidence for straight flight. Assistance only commands
  // extra lift with shallow banks, never rolls a free-flight pilot upright.
  const trim = G * horizontal * (direct ? 1 : 1 / Math.max(0.55, up.y))
  const base = Math.min(0.34, trim / Math.max(0.01, 5.4 * qS))
  const launch = !c.manual && !p.tookControl && p.age < 4.3
  const pull = launch
    ? limit((0.105 - Math.asin(limit(path.y, -1, 1))) * 4, -0.3, 0.32)
    : stick * authority * 0.4
  const target = limit((pull * speed) / Math.max(1, 5.4 * qS), -0.34, 0.34)
  p.alpha += (target - p.alpha) * response
  p.beta += (rudder * Math.min(0.19, (authority * 0.34 * speed) / Math.max(1, 4.5 * qS)) - p.beta) * response
  const alpha = base + p.alpha
  const cl = coefficient(alpha)
  const cy = p.beta * 4.5
  p.stall = Math.abs(alpha) > 0.28 || (speed < 24 && path.y > 0)
  const lift = qS * cl
  p.load = lift / G
  const cd =
    0.023 + (cl * cl) / (Math.PI * aspect * 0.8) + cy * cy * 0.06 + 0.32 * Math.max(0, Math.abs(alpha) - 0.28)
  const drag = qS * cd
  // Automatic speed governor with finite thrust and airbrake. The governor
  // compensates only straight-flight drag. Gravity and manoeuvring cost energy.
  const cruise = qS * (0.023 + Math.min(1.5, base * 5.4) ** 2 / (Math.PI * aspect * 0.8))
  const fast = limit((Math.max(desired, speed) - 255) / 120, 0, 1)
  const overspeed = speed > topSpeed + 1
  const gain = burn ? 6 : overspeed ? 4 : 0.34 + fast * 1.65
  const low = limit((desired - speed) * 0.34 + cruise, -30, accel)
  const high =
    cruise + limit((desired - speed) * gain, overspeed ? -680 : -110, burn ? 900 : accel * (1 + fast * 1.25))
  const thrust = low + fast * (high - low)
  const normal = up.multiplyScalar(lift).addScaledVector(right, qS * cy)
  normal.y -= G
  const parallel = normal.dot(path)
  // At the top of an exactly vertical climb there is no preferred fall direction.
  // Break the singularity with a small pitch-over moment before airspeed vanishes.
  if (speed < 24 && path.y > 0.985)
    normal.addScaledVector(new V(0, -1, 0).applyQuaternion(frame), 2 * (1 - speed / 24))
  normal.addScaledVector(path, -parallel)
  // Integrate curvature by rotation, so perpendicular lift adds no kinetic energy.
  const nextSpeed = Math.max(0.1, speed + (thrust - drag + parallel) * dt)
  const bend = new V().crossVectors(path, normal)
  const turn = Math.min(1.6, bend.length() / Math.max(1, (speed + nextSpeed) / 2)) * dt
  if (turn > 1e-10) {
    const dq = new Quaternion().setFromAxisAngle(bend.normalize(), turn)
    frame.premultiply(dq)
    path.applyQuaternion(dq)
  }
  storeVelocity(p, path.multiplyScalar(nextSpeed))
  return frame.multiply(new Quaternion().setFromEuler(new Euler(p.alpha, -p.beta, 0, 'YXZ')))
}
