import * as mp4 from 'mp4-muxer'
import * as webm from 'webm-muxer'
import { soundtrack, engineRPM } from './audio.js'

const hz = 48000,
  fps = 30
// Build audio against simulation time, independently of GPU throughput.
async function sound(film, tape, pref) {
  const ctx = new OfflineAudioContext(1, Math.ceil(film.duration * hz), hz)
  const {
    trial: r,
    planes: [p],
  } = film.state
  const song = soundtrack()
  if (song && pref.volume) {
    const music = ctx.createBufferSource(),
      level = ctx.createGain()
    music.buffer = song
    music.loop = true
    music.loopStart = 15
    music.loopEnd = 45
    level.gain.value = 0.21 * pref.volume
    music.connect(level).connect(ctx.destination)
    music.start(0, 15)
  }
  const motor = ctx.createOscillator(),
    level = ctx.createGain()
  motor.type = 'triangle'
  motor.connect(level).connect(ctx.destination)
  motor.start()
  function tone(t, from, to, duration, gain, type = 'sine') {
    const osc = ctx.createOscillator(),
      g = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(from, t)
    osc.frequency.exponentialRampToValueAtTime(to, t + duration)
    g.gain.setValueAtTime(Math.max(0.00001, gain), t)
    g.gain.exponentialRampToValueAtTime(0.00001, t + duration)
    osc.connect(g).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + duration)
  }
  let burn = false
  for (let t = 0; t < r.time; t += 0.1) {
    const { speed: airspeed, turbo } = tape.engine(t)
    const speed = engineRPM(airspeed)
    motor.frequency.linearRampToValueAtTime((p.j === 4 ? 35 : 47 + p.j * 13) + speed * (p.j === 4 ? 0.51 : 0.73) + (turbo ? 90 : 0), t)
    level.gain.linearRampToValueAtTime((0.08 + speed / 975) * 0.48 * pref.engines, t)
    if (turbo && !burn) tone(t, 72, 315, 0.61, 0.12 * pref.engines, 'triangle')
    burn = turbo
  }
  level.gain.linearRampToValueAtTime(0, r.time + 0.1)
  for (const split of tape.splits)
    tone(split.time, 680, split.bonus === 150 ? 1450 : 950, 0.16, 0.1 * pref.effects)
  if (r.done === 'Impacto') tone(r.time, 170, 32, 1.2, 0.25 * pref.effects, 'sawtooth')
  else tone(r.time, r.stars ? 650 : 380, r.stars ? 1400 : 115, 0.5, 0.16 * pref.effects)
  return (await ctx.startRendering()).getChannelData(0)
}

export async function encoder(film, tape, pref, fail) {
  if (!window.VideoEncoder || !window.AudioEncoder || !window.AudioData || !window.VideoFrame) return null
  for (const isMP4 of [true, false]) {
    const video = {
      codec: isMP4 ? 'avc1.42001f' : 'vp8',
      width: 1280,
      height: 720,
      bitrate: 3300000,
      framerate: fps,
      latencyMode: 'quality',
    }
    const audio = { codec: isMP4 ? 'mp4a.40.2' : 'opus', sampleRate: hz, numberOfChannels: 1, bitrate: 96000 }
    if (
      !(await VideoEncoder.isConfigSupported(video)).supported ||
      !(await AudioEncoder.isConfigSupported(audio)).supported
    )
      continue
    const api = isMP4 ? mp4 : webm
    const target = new api.ArrayBufferTarget()
    const mux = new api.Muxer({
      target,
      video: { codec: isMP4 ? 'avc' : 'V_VP8', width: 1280, height: 720, frameRate: fps },
      audio: { codec: isMP4 ? 'aac' : 'A_OPUS', numberOfChannels: 1, sampleRate: hz },
      firstTimestampBehavior: 'offset',
      ...(isMP4 ? { fastStart: 'in-memory' } : {}),
    })
    const samples = await sound(film, tape, pref)
    let closed = false,
      frame = 0,
      offset = 0
    function error(e) {
      if (!closed) fail(e)
    }
    const v = new VideoEncoder({
      output: (chunk, meta) => {
        if (!closed) mux.addVideoChunk(chunk, meta)
      },
      error,
    })
    const a = new AudioEncoder({
      output: (chunk, meta) => {
        if (!closed) mux.addAudioChunk(chunk, meta)
      },
      error,
    })
    function close() {
      closed = true
      if (v.state !== 'closed') v.close()
      if (a.state !== 'closed') a.close()
    }
    try {
      v.configure(video)
      a.configure(audio)
    } catch {
      close()
      continue
    }
    return {
      get time() {
        return frame / fps
      },
      get busy() {
        return v.encodeQueueSize > 3 || a.encodeQueueSize > 8
      },
      type: isMP4 ? 'video/mp4' : 'video/webm',
      close,
      push(canvas) {
        const stamp = (i) => Math.round((i * 1e6) / fps)
        const img = new VideoFrame(canvas, {
          timestamp: stamp(frame),
          duration: stamp(frame + 1) - stamp(frame),
        })
        try {
          v.encode(img, { keyFrame: frame % 60 === 0 })
        } finally {
          img.close()
        }
        frame++
        while (offset < Math.min(samples.length, (frame * hz) / fps)) {
          const block = samples.subarray(offset, offset + 960)
          const data = new AudioData({
            format: 'f32',
            numberOfFrames: block.length,
            numberOfChannels: 1,
            sampleRate: hz,
            timestamp: Math.round((offset * 1e6) / hz),
            data: block,
          })
          try {
            a.encode(data)
          } finally {
            data.close()
          }
          offset += block.length
        }
      },
      async finish() {
        await Promise.all([v.flush(), a.flush()])
        if (closed) return
        mux.finalize()
        return target.buffer
      },
    }
  }
  return null
}
