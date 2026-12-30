import assert from 'node:assert/strict'
import { create, step } from './sim.js'
import { prepare } from './battle.js'
for (let arena = 0; arena < 3; arena++)
  for (let mode of ['last', 'squad']) {
    let s = create(false, false, true, arena)
    prepare(s, mode)
    while (s.win < 0 && s.time < 302) step(s, {})
    assert.ok(s.win >= 0 && s.time <= 300.001 && s.king === -1)
    assert.ok(s.planes.every((p) => !p.fell || p.fell > 7))
    console.log(
      arena,
      mode,
      s.time,
      s.result,
      s.points,
      s.planes.map((p) => [p.kills, p.deaths, Math.round(p.fell || 0)].join('/')),
    )
  }
