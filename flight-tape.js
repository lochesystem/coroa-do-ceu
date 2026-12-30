import { Vector3, Quaternion, Euler } from 'three'
import { rot, orient, clamp } from './sim.js'

// Transient replay of the last attempt. Keep the smaller persistent record independent.
export function flightTape(course) {
  const stride = 22,
    rate = 30
  const frames = new Float32Array((Math.ceil(course.targets[2] * rate) + 3) * stride)
  const head = new Vector3(),
    gaze = new Quaternion(),
    e = new Euler()
  const q = new Quaternion(),
    tail = new Quaternion()
  let size = 0,
    xr = false,
    stopped = false
  function capture(s, c, pose, origin, yaw, pitch) {
    const t = Math.max(0, s.time),
      r = s.trial,
      p = s.planes[0]
    if (stopped || s.time < -1e-6 || (!r.done && !p.dead && t * rate + 1e-6 < size)) return
    if (p.dead || r.done) stopped = true
    if (pose) {
      xr = true
      head.copy(pose.position).applyQuaternion(origin.quaternion).add(origin.position)
      gaze.copy(pose.orientation).premultiply(origin.quaternion)
    } else if (!xr) {
      gaze.setFromEuler(e.set(pitch - 0.13, yaw, 0, 'YXZ'))
    }
    const i = size++ * stride
    frames.set([p.x, p.y, p.z], i)
    rot(p).toArray(frames, i + 3)
    head.toArray(frames, i + 7)
    gaze.toArray(frames, i + 10)
    frames.set(
      [
        p.speed,
        p.nitro,
        c.gas ?? p.gas ?? 0,
        c.roll || 0,
        c.pitch || 0,
        +!!p.turbo,
        +!!p.boost,
        +!!p.protect,
      ],
      i + 14,
    )
  }
  function player(result, splits, opponent) {
    const p = result.planes[0],
      r = result.trial
    const state = {
      ...result,
      planes: [{ ...p, dead: 0, out: false }],
      trial: { ...r, index: 0, points: 0, last: -10, delta: null },
    }
    const plane = state.planes[0],
      race = state.trial
    const cmd = {},
      position = new Vector3(),
      rotation = new Quaternion()
    let elapsed = 0
    function seek(time) {
      elapsed = time
      state.time = Math.min(r.time, time)
      const u = clamp(state.time * rate, 0, size - 1),
        a = Math.floor(u) * stride,
        b = Math.min(a + stride, (size - 1) * stride),
        f = u % 1
      const mix = (k) => frames[a + k] * (1 - f) + frames[b + k] * f
      plane.x = mix(0)
      plane.y = mix(1)
      plane.z = mix(2)
      orient(plane, q.fromArray(frames, a + 3).slerp(tail.fromArray(frames, b + 3), f))
      position.set(mix(7), mix(8), mix(9))
      rotation.fromArray(frames, a + 10).slerp(tail.fromArray(frames, b + 10), f)
      plane.speed = mix(14)
      plane.nitro = mix(15)
      cmd.gas = mix(16)
      cmd.roll = mix(17)
      cmd.pitch = mix(18)
      plane.turbo = frames[a + 19]
      plane.boost = frames[a + 20]
      plane.protect = frames[a + 21]
      const prev = race.index
      while (race.index < splits.length && splits[race.index].time <= state.time + 1e-6) {
        const split = splits[race.index]
        race.last = split.time
        race.bonus = split.bonus
        race.points += split.bonus
        if (opponent) race.delta = split.time - opponent.splits[race.index]
        race.index++
      }
      if (time >= r.time) race.points = r.points
      return prev !== race.index
    }
    return {
      state,
      cmd,
      position,
      rotation,
      seek,
      get elapsed() {
        return elapsed
      },
      duration: r.time + 1.65,
    }
  }
  function engine(t) {
    const i = Math.min(size - 1, Math.floor(t * rate)) * stride
    return { speed: frames[i + 14], turbo: frames[i + 19] || frames[i + 20] }
  }
  return {
    capture,
    player,
    engine,
    splits: [],
    get available() {
      return size > 0
    },
    get xr() {
      return xr
    },
  }
}
