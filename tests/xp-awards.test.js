import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-addxp.js'

test('Reject ambiguous XP awards before updating the player', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.isGroup = true
  m.mentionedJid = ['a']
  conn.fakeReply = () => {}
  user.exp = 10
  await assert.rejects(run({ text: '.5' }))
  assert.equal(user.exp, 10)
  await run({ text: '5' })
  assert.equal(user.exp, 15)
})
