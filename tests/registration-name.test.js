import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/rg-register.js'

test('Validate the trimmed registration name before saving', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.registered = false
  await assert.rejects(run({ text: '   .21' }))
  assert.equal(user.registered, false)
  await run({ text: '  Ada  .21' })
  assert.equal(user.name, 'Ada')
  assert.equal(user.age, 21)
})
