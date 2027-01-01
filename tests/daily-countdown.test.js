import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-daily.js'

test('Display remaining seconds during the daily reward cooldown', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.lastclaim = Date.now() - 86400000 + 30500
  await assert.rejects(run(), error => /3[01] Seconds/.test(error))
  user.lastclaim = 0
  user.credit = 0
  await run()
  assert.equal(user.credit, 2000)
})
