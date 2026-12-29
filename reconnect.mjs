import WebSocket from 'ws'
import assert from 'node:assert/strict'
let state = 0,
  token,
  code
function client() {
  let w = new WebSocket('ws://127.0.0.1:8080')
  w.on('open', () => w.send(JSON.stringify({ code, session: token })))
  w.on('message', (data) => {
    let m = JSON.parse(data)
    if (m.code && !state) {
      token = m.session
      code = m.code
      w.send('{"start":true}')
      state = 1
    }
    if (m.s && m.s.time >= 0 && state === 1) {
      state = 2
      w.close()
      setTimeout(client, 420)
    } else if (m.s && state === 2 && w.readyState === 1) {
      assert.ok(m.s.time > 0.2)
      assert.ok(!m.s.planes[0].out)
      console.log('Retomada OK')
      process.exit(0)
    }
  })
}
client()
setTimeout(() => process.exit(1), 9000)
