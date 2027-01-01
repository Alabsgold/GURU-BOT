import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-bank.js'

test('Keep large bank balances in the top wealth tier', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  for (const bank of [10000000000, 10000000001]) {
    user.bank = bank
    await run()
    assert.match(replies.pop(), /Billionaire/)
  }
})
