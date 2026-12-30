import WebSocket from 'ws'
import assert from 'node:assert/strict'
const url = process.argv[2] || 'ws://127.0.0.1:8080'
let guest,
  seen = new Map(),
  reference = null,
  stable = 0,
  samples = 0
function join(code) {
  const w = new WebSocket(url)
  w.on('open', () =>
    w.send(JSON.stringify({ code, j: 1, name: code ? 'Piloto B' : 'Piloto A', bots: false })),
  )
  w.on('message', (raw) => {
    const m = JSON.parse(raw)
    if (m.code && !m.live) {
      if (!code && !guest) guest = join(m.code)
      if (m.host && m.players.length === 2) w.send('{"start":true}')
    }
    if (!m.s) return
    const [p, b] = m.s.planes,
      t = m.s.time
    w.send(
      JSON.stringify({
        c: {
          free: true,
          gas: 0.85,
          turbo: !code && t > 2 && t < 4,
          roll: !code && t > 2.3 && t < 3.1 ? 1 : 0,
        },
      }),
    )
    if (t < 3.6) return
    assert.ok(!p.dead && !b.dead)
    assert.ok(Math.abs(p.weatherTime - t) < 0.0002 && p.region === m.s.arena)
    assert.ok(Number.isFinite(p.wx + p.wy + p.wz))
    if (t > 5.5) assert.ok(Math.abs(p.wx) + Math.abs(p.wz) > 0.3)
    const state = JSON.stringify([
      p.weatherTime,
      p.wx,
      p.wy,
      p.wz,
      p.wake,
      p.q,
      p.vx,
      p.vy,
      p.vz,
      p.load,
      p.nitro,
      p.turbo,
      b.nitro,
    ])
    if (seen.has(t)) {
      assert.equal(seen.get(t), state)
      samples++
    } else seen.set(t, state)
    if (!code && t > 3.75) {
      if (!reference) reference = p
      assert.ok(Math.abs(Math.cos(p.bank)) < 0.4, 'Expected sustained bank near 90 degrees')
      assert.ok(Math.abs(Math.hypot(p.vx, p.vy, p.vz) - p.speed) < 0.001)
      if (t > 5.8) assert.ok(p.vy < reference.vy - 12)
      assert.equal(b.nitro, 1)
      assert.ok(p.nitro < 0.65)
      stable++
      if (t > 6 && samples >= 35) {
        console.log(
          'OK',
          samples,
          'paired snapshots, bank',
          (p.bank * 180) / Math.PI,
          'nitro',
          p.nitro,
          'frames held',
          stable,
        )
        process.exit(0)
      }
    }
  })
}
join()
setTimeout(() => process.exit(1), 45000)
