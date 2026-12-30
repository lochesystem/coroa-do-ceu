import { allied } from './battle.js'
import { obscured } from './weather.js'
import { clear, dir, dist, rot, vec, clamp, ships, roll } from './sim.js'
import { fleetAt } from './patrol.js'

// Steering uses the same axes and limits as the stick. It never fires or changes throttle.
export function pursuit() {
  let id = -1,
    age = 0,
    previousDeaths = 0
  function reset() {
    id = -1
    age = 0
  }
  function update(s, p, c, dt, toggle) {
    if (p.dead || p.out || s.time < 0 || s.win >= 0) {
      reset()
      return
    }
    const stop = (message) => {
      if (id >= 0 && (c.aim || p.lock)) {
        c.cancel = true
      }
      reset()
      return message
    }
    if (toggle && id >= 0) return stop('Voo manual')
    if (!toggle && id < 0) return
    if (Math.max(Math.abs(c.roll), Math.abs(c.pitch), Math.abs(c.yaw)) > 0.24)
      return stop(toggle ? 'Neutralize o manche' : 'Voo manual')
    if (p.speed < 70) return stop('Acelere para perseguir')
    const fleet = s.patrol ? fleetAt(s.time) : ships
    const forward = dir(p)
    const eligible = (q) => q && q !== p && !allied(s, p, q) && !q.out && !q.dead && !q.protect
    if (toggle) {
      let nearest = 1200
      for (const q of s.planes) {
        if (!eligible(q)) continue
        const distance = dist(q, p)
        if (distance < 48 || distance >= nearest || forward.dot(vec(q).sub(p).normalize()) < 0.5) continue
        if (!clear(p, q, fleet, s.arena) || obscured(p, q, s.time, s.arena)) continue
        nearest = distance
        id = q.i
        previousDeaths = q.deaths
      }
      if (id < 0) return 'Sem alvo à frente até 1.200 m'
    }
    const q = s.planes[id]
    if (!eligible(q) || q.deaths !== previousDeaths || dist(p, q) > 1500) return stop('Alvo perdido')
    const local = vec(q).sub(p).applyQuaternion(rot(p).invert())
    if (local.z >= 0 || local.length() < 38) return stop('Voo manual • alvo passou')
    if (!clear(p, q, fleet, s.arena) || obscured(p, q, s.time, s.arena)) return stop('Alvo encoberto')
    const ahead = vec(p).addScaledVector(forward, Math.max(85, p.speed * 0.86))
    ahead.y -= 8
    if (ahead.length() > 3560 || !clear(p, ahead, fleet, s.arena))
      return stop('Retome o controle • obstáculo')
    // Ramp up turn rate in the aircraft frame, including when inverted.
    age += dt
    const rate = Math.min(1, age / 0.36) * 0.48
    const authority = roll[p.j] / 135
    c.free = true
    c.roll = 0
    c.yaw = clamp(Math.atan2(local.x, -local.z) * 3.2, -rate, rate) / (0.75 * authority)
    c.pitch = clamp(Math.atan2(local.y, Math.hypot(local.x, local.z)) * 3.2, -rate, rate) / (1.14 * authority)
    c.yaw = clamp(c.yaw)
    c.pitch = clamp(c.pitch)
    c.follow = id
  }
  return {
    update,
    reset,
    get id() {
      return id
    },
  }
}
