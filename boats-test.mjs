import { fleetAt, shipAt, periods } from './patrol.js'
import { solid, clear, create, step, pilot } from './sim.js'
import assert from 'node:assert/strict'
let tracks = []
for (let i of [0, 2, 4]) {
  let track = []
  for (let k = 0; k < 1200; k++) {
    let t = (k / 1200) * periods[i],
      [x, z, a, speed] = shipAt(i, t),
      [u, v] = shipAt(i, t + 0.05)
    assert.ok(Math.abs(Math.hypot(x - u, z - v) / 0.05 - speed) < 0.45, [i, t, x, z, u, v, speed].join())
    assert.ok((u - x) * Math.sin(a) + (v - z) * Math.cos(a) < -0.045 * speed)
    for (let j = 0; j < 16; j++) {
      let px = x + 46 * Math.cos((j * Math.PI) / 8),
        pz = z + 46 * Math.sin((j * Math.PI) / 8)
      assert.ok(!solid({ x: px, z: pz, y: 1 }, []), 'obstacle ' + [i, t, x, z, px, pz])
    }
    track.push([x, z])
  }
  for (let other of tracks)
    for (let [x, z] of track)
      for (let [a, b] of other) assert.ok((x - a) ** 2 + (z - b) ** 2 > 100 ** 2, 'too close ' + [x, z, a, b])
  tracks.push(track)
}

// Verify separation over each full cycle, including the wraparound.
for (let i = 0; i < 6; i += 2) {
  for (let j = 0; j < 1000; j++) {
    const t = (periods[i] * j) / 1000,
      [x, z] = shipAt(i, t),
      [a, b] = shipAt(i + 1, t)
    assert.ok(Math.hypot(x - a, z - b) > 100)
    const [u, v] = shipAt(i, t + periods[i])
    assert.ok(Math.hypot(u - x, v - z) < 0.00001)
  }
}
const t = 23,
  fleet = fleetAt(t),
  [x, z, a] = fleet[0]
const point = (d) => ({ x: x + d * Math.cos(a), y: 4, z: z - d * Math.sin(a) })
assert.ok(solid(point(0), fleet))
assert.ok(!solid(point(0), fleetAt(t + 10)))
assert.ok(!clear(point(-18), point(18), fleet))
assert.ok(clear(point(-18), point(18), fleetAt(t + 10)))
for (let delay of [0, 10]) {
  const s = create(false, false, false)
  s.time = t + delay - 1 / 60
  s.shots = [
    { ...point(-16), v: { x: Math.cos(a), y: 0, z: -Math.sin(a) }, life: 1, k: 0, m: false, target: -1 },
  ]
  step(s, [])
  assert.equal(s.shots.length, delay ? 1 : 0)
  const p = (s.planes[0] = {
    ...pilot(0, 1, 'Teste'),
    ...point(-12),
    yaw: a - Math.PI / 2,
    age: 10,
    speed: 210,
  })
  step(s, [{ gas: 1 }])
  assert.equal(!!p.dead, !delay)
}
console.log('Rotas, separação, retorno, casco, tiro e passagem após saída da lancha OK')
