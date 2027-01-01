import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/main-runtime.js'

test('Show process uptime when the parent process is unavailable', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  t.mock.method(process, 'uptime', () => 90061)
  conn.sendMessage = (_, { text }) => {
    replies.push(text)
    return { key: {} }
  }
  conn.relayMessage = async () => {}
  await run()
  assert.match(replies.pop(), /01d 01h 01m 01s/)
})
