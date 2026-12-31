export const engineRPM = speed => Math.min(360, speed * 0.5 + Math.min(55, speed * 0.4))
let boosting = false
let ac,
  music,
  mix,
  bus,
  engineBus,
  motor,
  noise,
  mg,
  track,
  shot = 0,
  last = '',
  vol = 1
export function init() {
  if (ac) {
    ac.resume()
    return
  }
  ac = new AudioContext()
  ac.resume()
  mix = ac.createGain()
  mix.connect(ac.destination)
  bus = ac.createGain()
  bus.gain.value = 0.52
  bus.connect(mix)
  let buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate),
    a = buf.getChannelData(0)
  for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1
  noise = () => {
    let n = ac.createBufferSource()
    n.buffer = buf
    n.loop = true
    return n
  }
  mg = ac.createGain()
  mg.gain.value = 0
  engineBus = ac.createGain()
  engineBus.gain.value = 0
  engineBus.connect(mix)
  mg.connect(engineBus)
  motor = ac.createOscillator()
  motor.type = 'triangle'
  motor.connect(mg)
  motor.start()
  let n = noise(),
    f = ac.createBiquadFilter()
  f.frequency.value = 1250
  n.connect(f).connect(mg)
  n.start()
  fetch('assets/sky.mp3')
    .then((v) => v.arrayBuffer())
    .then((v) => ac.decodeAudioData(v))
    .then((b) => {
      track = b
      last = ''
    })
}
export function fx(a = 540, b = 880, len = 0.11, v = 0.2, type = 'sine', pan = 0, motorFX = false) {
  if (!ac) return
  const t = ac.currentTime,
    g = ac.createGain(),
    o = type === 'noise' ? noise() : ac.createOscillator(),
    f = ac.createBiquadFilter(),
    p = ac.createStereoPanner()
  if (type !== 'noise') {
    o.type = type
    o.frequency.setValueAtTime(a, t)
    o.frequency.exponentialRampToValueAtTime(b, t + len)
  } else {
    f.frequency.setValueAtTime(a, t)
    f.frequency.exponentialRampToValueAtTime(b, t + len)
  }
  g.gain.setValueAtTime(v, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  p.pan.value = pan
  o.connect(f)
    .connect(g)
    .connect(p)
    .connect(motorFX ? engineBus : bus)
  o.start()
  o.stop(t + len)
}
export function audio(p, s, c, volume, effects, engines = 0.3) {
  if (!ac) return
  let t = ac.currentTime
  engineBus.gain.setTargetAtTime(engines * 0.48, t, 0.045)
  bus.gain.setTargetAtTime(effects * 0.6, t, 0.08)
  const burn = !!(p && !p.dead && (p.turbo || p.boost))
  if (burn && !boosting) {
    fx(300, 3900, 0.92, 0.74, 'noise', 0, true)
    fx(72, 315, 0.61, 0.24, 'triangle', 0, true)
  }
  boosting = burn
  const rpm = p ? engineRPM(p.speed) : 0
  mg.gain.setTargetAtTime(p && !p.dead ? 0.08 + rpm / 975 : 0, t, 0.1)
  if (p) {
    motor.frequency.setTargetAtTime((p.j === 4 ? 35 : 47 + p.j * 13) + rpm * (p.j === 4 ? 0.51 : 0.73) + (burn ? 90 : 0), t, 0.09)
    if (c.fire && !p.hot && !p.dead && t > shot && s.time > 0) {
      shot = t + 0.065
      fx(1800, 170, 0.14, 0.68, 'noise')
      fx(155, 38, 0.12, 0.42, 'sawtooth')
    }
  }
  if (!track) return
  let k = !p || s.win >= 0 ? 0 : p.i === s.king || s.left < 60 ? 2 : 1
  if (last !== k) {
    if (music) {
      music.g.gain.setTargetAtTime(0, t, 0.25)
      music.o.stop(t + 2)
    }
    let o = ac.createBufferSource(),
      g = ac.createGain()
    o.buffer = track
    o.loop = true
    o.loopStart = [0, 15, 45][k]
    o.loopEnd = [15, 45, 59.97][k]
    o.connect(g).connect(mix)
    g.gain.value = 0
    o.start(t, o.loopStart)
    music = { o, g }
    last = k
  }
  music.g.gain.setTargetAtTime(volume * (p ? 0.21 : 0.32), t, 0.3)
}

// Only the game mix goes to the video. No microphone or screen permissions.
export function captureMix() {
  init()
  const output = ac.createMediaStreamDestination()
  mix.connect(output)
  return {
    track: output.stream.getAudioTracks()[0],
    close() {
      mix.disconnect(output)
      output.stream.getTracks().forEach((t) => t.stop())
    },
  }
}
export const soundtrack = () => track
