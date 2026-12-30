import assert from 'node:assert/strict'
import { Quaternion, Vector3 } from 'three'
import { flightTape } from './flight-tape.js'
import { beginTrial, raceStep } from './trials.js'
import { create, pilot, rot } from './sim.js'
for (const arena of [0, 1, 2]) {
  for (const mode of ['VR', 'screen']) {
    const s = create(false, true, false, arena)
    s.planes[0] = pilot(0, 0, 'Replay')
    beginTrial(s, 0)
    const tape = flightTape(s.trial.course)
    const origin = { position: new Vector3(-1, 0, 0), quaternion: new Quaternion() }
    const pose =
      mode === 'VR'
        ? {
            position: new Vector3(1.05, 0.04, -0.02),
            orientation: new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), 0.43),
          }
        : null
    const cmd = { gas: 0.9, free: true, pitch: 0, roll: 0 }
    let expected
    while (!s.trial.done) {
      const prev = s.trial.index
      raceStep(s, cmd)
      tape.capture(
        s,
        cmd,
        pose
          ? {
              position: pose.position,
              orientation: {
                x: pose.orientation.x,
                y: pose.orientation.y,
                z: pose.orientation.z,
                w: pose.orientation.w,
              },
            }
          : null,
        origin,
        0,
        0,
      )
      if (prev !== s.trial.index) tape.splits.push({ time: s.trial.split, bonus: s.trial.bonus })
      if (Math.abs(s.time - 1) < 0.0001) expected = { ...s.planes[0] }
    }
    assert.ok(tape.available)
    assert.equal(tape.xr, !!pose)
    const result = JSON.stringify(s)
    for (let repeat = 0; repeat < 2; repeat++) {
      const movie = tape.player(s, tape.splits, null)
      movie.seek(1)
      const p = movie.state.planes[0]
      assert.ok(new Vector3().copy(p).distanceTo(expected) < 0.01)
      assert.ok(rot(p).angleTo(rot(expected)) < 0.001)
      assert.ok(Math.abs(movie.cmd.gas - 0.9) < 0.001)
      if (pose) {
        assert.ok(movie.position.distanceTo(new Vector3(0.05, 0.04, -0.02)) < 0.0001)
        assert.ok(movie.rotation.angleTo(pose.orientation) < 0.001)
      }
      movie.seek(movie.duration)
      assert.equal(movie.state.trial.points, s.trial.points)
      assert.equal(movie.state.trial.index, s.trial.index)
      assert.equal(movie.state.time, s.trial.time)
      assert.equal(result, JSON.stringify(s))
    }
  }
}
console.log('Replay poses, clocks, repeat, score and results OK')
