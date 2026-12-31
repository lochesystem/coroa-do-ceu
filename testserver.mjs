import WebSocket from 'ws'
const arena = Number(process.argv[3] || 0)
const url = process.argv[2] || 'ws://localhost:8080'
let a,
  b,
  values = [],
  ticks = 0
function join(code) {
  let w = new WebSocket(url)
  w.on('open', () =>
    w.send(
      JSON.stringify({
        code,
        arena: code ? 0 : arena,
        j: code ? 2 : 4,
        fleet: 5,
        name: code ? 'Piloto B' : 'Piloto A',
        bots: true,
      }),
    ),
  )
  w.on('message', (raw) => {
    let m = JSON.parse(raw)
    if (m.error || (m.code && m.arena !== arena) || (m.s && m.s.arena !== arena))
      throw Error(m.error || 'Arena divergente')
    if (m.code && !m.live) {
      if (!code && !b) b = join(m.code)
      if (m.host && m.players.length === 2) w.send('{"start":true}')
    }
    if (m.s) {
      if (m.s.planes[0].j !== 4 || m.s.planes[0].hp !== 165 || m.s.planes[1].j !== 2) throw Error("Modelo incorreto")
      if (!values.includes(w)) values.push(w)
      if (m.s.planes.length !== 8 || m.s.planes[1].name !== 'Piloto B') throw Error('sala')
      w.send(JSON.stringify({ c: { gas: 1, fire: true } }))
      if (m.s.time > 0.6 && values.length === 2 && m.s.planes[0].speed > 0 && m.s.planes[1].speed > 0) {
        console.log(
          'OK arena ' + arena,
          url,
          m.s.planes.slice(0, 2).map((p) => [p.name, p.speed, p.fired]),
        )
        process.exit(0)
      }
    }
  })
  return w
}
a = join()
setTimeout(() => process.exit(1), 45000)
