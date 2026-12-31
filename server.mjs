import { prepare } from './battle.js'
import { arenaId, terrainField } from './arenas.js'
import { createServer } from 'node:http'
import { WebSocketServer } from 'ws'
import { randomBytes } from 'node:crypto'
import { create, pilot, step, drop, clamp, names, jets } from './sim.js'
// Prepare terrain before accepting pilots so opening a new arena never stalls a live room.
terrainField(1)
terrainField(2)
const http = createServer((req, res) => res.end('Coroa do Céu • 0.21.0 • online'))
const rooms = new Map(),
  wss = new WebSocketServer({ server: http, maxPayload: 2048 }),
  encode = (v) => JSON.stringify(v, (k, v) => (typeof v === 'number' ? Math.round(v * 10000) / 10000 : v)),
  send = (w, v) => {
    if (w.readyState === 1 && w.bufferedAmount < 150000) w.send(encode(v))
  }
function info(r) {
  const roster = [...r.clients].sort((a, b) => a.i - b.i)
  for (let w of r.clients)
    send(w, {
      code: r.code,
      session: w.session,
      i: w.i,
      host: w === r.clients.values().next().value,
      arena: r.arena,
      bots: r.bots,
      shared: r.shared,
      mode: r.mode,
      players: roster.map((x) => x.name),
      myTeam: r.mode === 'squad' ? (r.live ? r.s.teams[w.i] : roster.indexOf(w) % 2) : undefined,
      veteran: r.veteran,
      live: r.live,
    })
}
wss.on('connection', (w) => {
  let r,
    last = 0,
    count = 0
  w.on('message', (data) => {
    try {
      if (Date.now() - last > 1000) {
        last = Date.now()
        count = 0
      }
      if (++count > 100) return w.close()
      let m = JSON.parse(data)
      if (!m || typeof m !== 'object') return w.close()
      if (!r) {
        let code = m.code
        if (!code) {
          if (rooms.size > 64) return w.close()
          do {
            code = randomBytes(2).toString('hex').toUpperCase()
          } while (rooms.has(code))
          rooms.set(code, {
            code,
            arena: arenaId(m.arena),
            bots: !!m.bots,
            veteran: m.veteran === true,
            mode: ['last', 'squad'].includes(m.mode) ? m.mode : null,
            shared: !!m.shared,
            clients: new Set(),
            away: new Map(),
            live: false,
            cmd: {},
          })
        }
        let room = rooms.get(code)
        if (room && ((room.martelo && m.fleet !== jets.length) ||
            (m.j === 4 && [...room.clients].some(c => c.fleet !== jets.length))))
          return send(w, { error: 'Atualizem o jogo para voar com o Martelo.' })
        if (room?.mode && m.battle !== 1) return send(w, { error: 'Atualize o jogo para acessar este modo.' })
        if (room?.arena && m.arena == null)
          return send(w, { error: 'Atualize o jogo para acessar esta arena.' })
        if (room?.live && room.away.has(m.session)) {
          let prev = room.away.get(m.session)
          room.away.delete(m.session)
          r = room
          Object.assign(w, prev)
          r.clients.add(w)
          info(r)
          return
        }
        if (!room || room.clients.size >= 8 || room.live)
          return send(w, { error: 'Sala ausente, cheia ou em voo' })
        r = room
        w.session = randomBytes(18).toString('hex')
        w.i = [0, 1, 2, 3, 4, 5, 6, 7].find((i) => ![...r.clients].some((x) => x.i === i))
        w.name = String(m.name || names[w.i]).slice(0, 14)
        w.j = clamp(m.j | 0, 0, jets.length - 1)
        w.fleet = m.fleet
        if (w.j === 4) r.martelo = true
        r.clients.add(w)
        info(r)
        return
      }
      if (m.start && r.clients.values().next().value === w && (!r.live || r.s.win >= 0)) {
        if (r.mode && !r.bots && r.clients.size < 2)
          return send(w, { notice: 'Aguarde pelo menos dois pilotos.' })
        r.away.clear()
        r.s = create(r.shared, false, r.bots, r.arena)
        for (let x of r.clients) r.s.planes[x.i] = pilot(x.i, x.j, x.name)
        prepare(r.s, r.mode)
        r.s.veteran = r.veteran
        r.live = true
        r.cmd = {}
        info(r)
      }
      if (m.c && r.live) {
        let c = {}
        for (let k of ['pitch', 'roll', 'yaw', 'gas']) c[k] = clamp(Number(m.c[k]) || 0)
        for (let k of ['aim', 'use', 'swap', 'cancel', 'fire', 'turbo', 'soft', 'manual']) c[k] = !!m.c[k]
        if (Number.isInteger(m.c.follow) && m.c.follow >= 0 && m.c.follow < 8) c.follow = m.c.follow
        c.free = m.c.free !== false
        if (Number.isFinite(m.stamp) && m.stamp >= 0 && m.stamp < 1e9) {
          c.stamp = m.stamp
          c.start = r.s.time
        }
        r.cmd[w.i] = c
        w.at = Date.now()
      }
    } catch {
      w.close()
    }
  })
  w.on('close', () => {
    if (!r) return
    r.clients.delete(w)
    if (r.live && r.s.win < 0) {
      let { i, j, name, session, fleet } = w
      r.away.set(session, { i, j, name, session, fleet })
      r.cmd[i] = { gas: 0.75, cancel: true }
      setTimeout(() => {
        if (!r.away.delete(session)) return
        let p = r.s.planes[i]
        drop(r.s, p)
        p.out = true
        if (!r.clients.size && !r.away.size) rooms.delete(r.code)
      }, 5000)
    } else if (!r.clients.size && !r.away.size) rooms.delete(r.code)
    info(r)
  })
})
let tick = 0,
  t = performance.now()
setInterval(() => {
  let now = performance.now()
  t = Math.max(t, now - 200)
  while (t < now) {
    t += 1000 / 60
    tick++
    for (let r of rooms.values())
      if (r.live) {
        for (let w of r.clients) if (Date.now() - w.at > 800) r.cmd[w.i] = { gas: 0.7, cancel: true }
        step(r.s, r.cmd)
        if (tick % 3 === 0) r.pending = true
        if (r.pending && t >= now && r.clients.size) {
          r.pending = false
          let s = r.s,
            events = s.events.filter((e) => e.time > s.time - 0.4)
          // One encoding per room, even after several simulation steps in a busy tick.
          for (const p of s.planes) {
            const c = r.cmd[p.i]
            p.ack = c?.stamp == null ? undefined : c.stamp + s.time - c.start
          }
          const packet = encode({ s: { ...s, events } })
          for (const w of r.clients) if (w.readyState === 1 && w.bufferedAmount < 32768) w.send(packet)
        }
      }
  }
}, 8)
http.listen(process.env.PORT || 8080)
