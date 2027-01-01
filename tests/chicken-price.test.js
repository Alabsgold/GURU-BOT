import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-buychicken.js'

test('Check the full chicken price before charging the wallet', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  Object.assign(user, { credit: 999, chicken: 0 })
  await run()
  assert.equal(user.credit, 999)
  user.credit = 1000
  await run()
  assert.equal(user.credit, 0)
  assert.equal(user.chicken, 1)
})
