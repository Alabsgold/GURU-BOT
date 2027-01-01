import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-delwarn.js'

test('Allow removing a warning by replying without a mention array', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.warn = 1
  m.isGroup = true
  m.quoted = { sender: 'a' }
  await run()
  assert.equal(user.warn, 0)
  await run()
  assert.equal(user.warn, 0)
})
