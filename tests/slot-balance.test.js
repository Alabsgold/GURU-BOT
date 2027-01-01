import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-slot.js'

test('Keep invalid slot stakes from writing NaN to player credit', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.credit = 1000
  m.react = () => {}
  for (const stake of ['.5', 'Infinity', '500.9']) {
    await assert.rejects(run({ args: [stake] }))
    assert.equal(user.credit, 1000)
    assert.equal(user.lastslot, undefined)
  }
})
