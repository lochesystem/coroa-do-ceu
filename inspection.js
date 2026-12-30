import { Vector3, MathUtils } from 'three'
const up = new Vector3(0, 1, 0)
export const home = new Vector3(0, 125.55, 3214)
export const center = new Vector3(3.4, 121.55, 3200)
export function tour() {
  const position = home.clone(),
    forward = new Vector3(),
    side = new Vector3()
  let yaw = 0,
    owner = null,
    last = 0,
    snap = false
  function reset() {
    position.copy(home)
    yaw = 0
    owner = null
    snap = false
  }
  function move(x, z, y, turn, heading, dt) {
    if (!snap && Math.abs(turn) > 0.72) {
      yaw -= (Math.sign(turn) * Math.PI) / 6
      snap = true
    }
    if (Math.abs(turn) < 0.36) snap = false
    forward.copy(heading).setY(0)
    if (forward.lengthSq() < 0.001) forward.set(-Math.sin(yaw), 0, -Math.cos(yaw))
    forward.normalize()
    side.crossVectors(forward, up)
    const d = (Math.min(0.055, dt) * 3.6) / Math.max(1, Math.hypot(x, z))
    position.addScaledVector(forward, -z * d).addScaledVector(side, x * d)
    position.x = MathUtils.clamp(position.x, -16, 18)
    position.z = MathUtils.clamp(position.z, 3183, 3220)
    position.y = MathUtils.clamp(position.y - y * d * 0.7, 121.99, 133)
  }
  function release(h) {
    if (h === undefined || owner === h) owner = null
  }
  function drag(h, down, press, ray) {
    if (!down) release(h)
    const a = ray.direction,
      o = ray.origin
    const distance = a.y < -0.015 ? (center.y - o.y) / a.y : -1
    const x = o.x + distance * a.x - center.x,
      z = o.z + distance * a.z - center.z
    const radius = Math.hypot(x, z)
    const over = distance > 0 && distance < 40 && radius < 5.48
    const angle = Math.atan2(x, z)
    if (press && down && over && owner === null) {
      owner = h
      last = angle
    }
    let delta = 0
    if (owner === h && distance > 0 && radius > 0.18) {
      delta = Math.atan2(Math.sin(angle - last), Math.cos(angle - last))
      if (Math.abs(delta) > 0.75) delta = 0
      last = angle
    }
    return { over, delta, holding: owner === h, distance }
  }
  return {
    position,
    reset,
    move,
    drag,
    release,
    get yaw() {
      return yaw
    },
  }
}
