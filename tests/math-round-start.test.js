import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/game-math.js'

test('Prevent concurrent maths requests from replacing an active round', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  const timers = []
  t.mock.method(global, 'setTimeout', fn => timers.push(fn))
  const opts = { args: ['easy'] }
  conn.reply = async () => { throw Error('offline') }
  await assert.rejects(run(opts))
  let sent = 0
  conn.reply = async () => ({ id: ++sent })
  await Promise.all([run(opts), run(opts)])
  assert.equal(sent, 1)
  assert.equal(timers.length, 1)
  assert.equal(conn.math.room[0].id, 1)
})
