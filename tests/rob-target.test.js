import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-rob.js'

test('Avoid spending the rob cooldown on a self-target', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.exp = 4000
  m.chat = m.sender
  t.mock.method(Math, 'random', () => 0.5)
  await run()
  assert.equal(user.lastrob, undefined)
  assert.equal(user.exp, 4000)
  global.db.data.users.b = { exp: 3000 }
  m.isGroup = true
  m.quoted = { sender: 'b' }
  await run()
  assert.equal(user.exp, 5500)
  assert.equal(global.db.data.users.b.exp, 1500)
})
