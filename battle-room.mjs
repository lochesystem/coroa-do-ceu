import WebSocket from 'ws'
import assert from 'node:assert/strict'
const timer = setTimeout(() => {
  throw Error('Room timeout')
}, 35000)
const url = process.argv[2] || 'ws://127.0.0.1:8080'
async function test(mode, n) {
  const sockets = []
  let code
  for (let i = 0; i < n; i++)
    await new Promise((done, reject) => {
      const w = new WebSocket(url)
      sockets.push(w)
      w.on('error', reject)
      w.once('open', () =>
        w.send(
          JSON.stringify({
            name: 'Teste ' + i,
            code,
            mode: i ? 'crown' : mode,
            battle: 1,
            veteran: mode === 'squad',
            bots: false,
          }),
        ),
      )
      w.once('message', (data) => {
        const m = JSON.parse(data)
        assert.equal(m.mode, mode)
        assert.equal(m.i, i)
        assert.equal(m.veteran, mode === 'squad')
        if (mode === 'squad') assert.equal(m.myTeam, i % 2)
        code = m.code
        done()
      })
    })
  const ready = sockets.map(
    (w) =>
      new Promise((done) =>
        w.on('message', (data) => {
          const { s } = JSON.parse(data)
          if (!s) return
          assert.equal(s.mode, mode)
          assert.equal(s.veteran, mode === 'squad')
          assert.equal(s.king, -1)
          assert.equal(s.planes.filter((p) => !p.out).length, n)
          assert.deepEqual(
            s.teams,
            Array.from({ length: n }, (_, i) => i % 2),
          )
          w.send(JSON.stringify({ c: { gas: 0.86 } }))
          if (s.time > 0.4 && s.planes.every((p) => p.out || p.speed > 0)) done()
        }),
      ),
  )
  sockets[0].send('{"start":true}')
  await Promise.all(ready)
  sockets.forEach((w) => w.close())
  console.log(mode, n, 'clients OK')
}
await test('squad', 8)
await test('last', 4)
clearTimeout(timer)
