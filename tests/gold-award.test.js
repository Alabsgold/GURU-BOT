import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-addGold.js'

test('Prevent invalid gold awards from corrupting wallet balances', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.credit = 12
  m.isGroup = true
  m.mentionedJid = ['a']
  conn.fakeReply = () => {}
  for (const text of ['.5', '1.9', 'Infinity', '9007199254740991']) {
    await assert.rejects(run({ text }))
    assert.equal(user.credit, 12)
  }
  await run({ text: '3' })
  assert.equal(user.credit, 15)
})
