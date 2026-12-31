import { Vector3, Quaternion, MathUtils } from 'three'
import { roll, clamp } from './sim.js'

const rigs = new WeakMap()
function rig(root) {
  const parts = []
  root.traverse((node) => {
    const { hinge, control, side, fan } = node.userData
    if (fan) parts.push({ node, control: 'Fan', side: fan })
    if (hinge) parts.push({ node, control, side, axis: new Vector3(...hinge).normalize() })
  })
  rigs.set(root, parts)
  return parts
}
// All hinge axes point towards +X or up. A positive horizontal angle lowers
// the trailing edge. Keep this cosmetic layer independent of flight physics.
export function pose(root, state) {
  const { bank, pitch, yaw, flap } = state
  for (const { node, control, side, axis } of rigs.get(root) || rig(root)) {
    let angle = 0
    switch (control) {
      case 'Fan':
        node.rotation.z = side * (state.spin ?? 0)
        continue
      case 'Flap':
        angle = 23 * flap
        break
      case 'Aileron':
        angle = -side * bank * 22
        break
      case 'Elevator':
        angle = -pitch * 25
        break
      case 'Canard':
        angle = pitch * 19
        break
      case 'Rudder':
        angle = yaw * 27
        break
      case 'Elevon':
        angle = clamp(-side * bank * 0.78 - pitch * 0.85) * 29
        break
    }
    node.quaternion.setFromAxisAngle(axis, angle * MathUtils.DEG2RAD)
  }
}

export function actuators(j) {
  const previous = new Quaternion(),
    delta = new Quaternion()
  const state = { bank: 0, pitch: 0, yaw: 0, flap: 0, spin: 0 }
  let last
  return (q, speed, time, cmd) => {
    if (time === last) return state
    const dt = time - last
    const reset = last === undefined || dt < 0 || dt > 0.35
    last = time
    // Infer local angular rates from recorded or replicated attitudes. Quaternion
    // differences avoid false full deflection during inverted flight and loops.
    delta.copy(previous).invert().multiply(q)
    previous.copy(q)
    const rate = reset ? 0 : (delta.w < 0 ? -2 : 2) / dt
    // Integrate angular travel. Keep each step under half a vane pitch to avoid reverse strobing.
    if (!reset)
      state.spin = (state.spin + Math.min(0.21, dt * (1.25 + 4.8 * Math.min(speed / 300, 1)))) % (2 * Math.PI)
    const turn = roll[j] / 135
    const response = reset ? 1 : 1 - Math.exp(-dt * (j === 4 ? 8 : j === 2 ? 9 : 15))
    const authority = 1 - 0.28 * MathUtils.smoothstep(speed, 155, 315)
    const bank = cmd?.roll ?? (-delta.z * rate) / (roll[j] * MathUtils.DEG2RAD)
    const pitch = cmd?.pitch || (delta.x * rate) / (1.14 * turn)
    const yaw = cmd?.yaw ?? (-delta.y * rate) / (0.75 * turn)
    state.bank += (clamp(bank) * authority - state.bank) * response
    state.pitch += (clamp(pitch) * authority - state.pitch) * response
    state.yaw += (clamp(yaw) * authority - state.yaw) * response
    const flap = 1 - MathUtils.smoothstep(speed, 62, 116)
    state.flap += (flap - state.flap) * (reset ? 1 : 1 - Math.exp(-dt * 2.65))
    return state
  }
}

// Stagger the ground crew's control check so each axis is easy to inspect.
export function checkSurfaces(root, t, check = true) {
  const phase = check ? t % 9 : 0
  const sweep = (start) => Math.sin(2 * Math.PI * clamp((phase - start) / 2, 0, 1))
  pose(root, {
    spin: t * 1.25,
    bank: sweep(0),
    pitch: sweep(2),
    yaw: sweep(4),
    flap: 0.5 - 0.5 * Math.cos(Math.PI * clamp(phase - 6, 0, 2)),
  })
}
