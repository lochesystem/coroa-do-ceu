import { clamp, move, rot, orient, groundVelocity, dist } from './sim.js'

// Clock values are seconds. Never feed client timestamps into server physics.
export function flightLink() {
  let baseline, last, received, time, raw, predicted, id
  const inputs = []
  function reset() {
    baseline = last = received = time = raw = predicted = undefined
    inputs.length = 0
  }
  function record(c, now) {
    inputs.push({ c, now })
    while (inputs.length && inputs[0].now < now - 0.55) inputs.shift()
  }
  function pose(p, a) {
    p.x = a.x
    p.y = a.y
    p.z = a.z
    p.q = a.q
    p.yaw = a.yaw
    p.bank = a.bank
    p.pitch = a.pitch
  }
  function drift(p, v, d) {
    p.x += v.x * d
    p.y += v.y * d
    p.z += v.z * d
  }
  function advance(p, c, dt) {
    while (dt > 1e-6) {
      const part = Math.min(dt, 1 / 60)
      move(p, c, part)
      dt -= part
    }
  }
  // Re-run only motion since the last command processed by the host.
  // Damage, pickups, locks and respawns always come from the snapshot.
  function replay(p, end) {
    if (!inputs.length || !Number.isFinite(p.ack)) return
    let t = Math.max(p.ack, end - 0.25, inputs[0].now)
    for (let i = 0; i < inputs.length && t < end; i++) {
      const until = Math.min(end, inputs[i + 1]?.now ?? end)
      if (until <= t) continue
      advance(p, inputs[i].c, until - t)
      t = until
    }
  }
  function receive(s, old, me, now) {
    if (!old || s.time < old.time || now - received > 0.65 || id !== me) reset()
    id = me
    received = now
    // Lowest recent transport delay rejects queued packets. Allow slow clock drift.
    baseline = clamp((baseline ?? Infinity) + 0.0006, now - s.time - 0.2, now - s.time)
    time = now - baseline
    raw = s.planes.map((a) => ({ ...a }))
    predicted = undefined
    if (s.time < 0 || s.win >= 0) return
    for (const p of s.planes) {
      if (p.out || p.dead) continue
      const a = old?.planes[p.i]
      if (p.i === me) {
        predicted = { ...p }
        if (a && !a.dead && a.deaths === p.deaths) replay(predicted, last ?? now)
      }
      if (last == null || !a || a.dead || a.out || a.deaths !== p.deaths || a.j !== p.j || dist(a, p) > 130)
        continue
      pose(p, a)
      if (p.i === me && predicted.vx != null) {
        for (const key of [
          'vx',
          'vy',
          'vz',
          'alpha',
          'beta',
          'speed',
          'omega',
          'wx',
          'wy',
          'wz',
          'weatherTime',
        ])
          p[key] = predicted[key]
      }
    }
  }
  function frame(s, c, now, dt) {
    if (!raw || s.time < 0 || s.win >= 0) return
    const end = Math.min(now, received + 0.25)
    const delta = clamp(end - (last ?? now - dt), 0, 0.1)
    last = end
    time = clamp(end - baseline, s.time, s.time + 0.25)
    const age = time - s.time
    if (delta <= 0) return
    for (const p of s.planes) {
      if (p.dead || p.out) continue
      const local = p.i === id,
        a = local ? predicted : raw[p.i]
      if (!a) continue
      const gain = 1 - Math.exp(-delta * (local ? 8 : 18))
      let offset = 0,
        forward
      if (local) {
        advance(a, c, delta)
        advance(p, c, delta)
      } else {
        forward = groundVelocity(a)
        drift(p, forward, delta)
        offset = age
      }
      p.x += (a.x + (forward?.x ?? 0) * offset - p.x) * gain
      p.y += (a.y + (forward?.y ?? 0) * offset - p.y) * gain
      p.z += (a.z + (forward?.z ?? 0) * offset - p.z) * gain
      if (a.q || p.q || p.bot) orient(p, rot(p).slerp(rot(a), gain))
    }
    for (const shot of s.shots) {
      drift(shot, shot.v, (age - (shot.drawAge || 0)) * (shot.speed ?? (shot.m ? 430 : 900)))
      shot.drawAge = age
    }
  }
  return {
    reset,
    record,
    receive,
    frame,
    get time() {
      return time
    },
  }
}
