import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-give-gold.js'

test('Match transfer confirmations to the original chat and recheck funds', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.credit = 10
  const recipient = global.db.data.users.b = { credit: 0 }
  m.mentionedJid = ['b']
  await run({ args: ['credit', '8'], command: 'give', usedPrefix: '/' })
  const answer = (text, chat = m.chat) => handler.before({ ...m, chat, text, id: 'reply' })
  await answer('yesterday')
  await answer('yes', 'other')
  const pending = user.credit
  user.credit = 4
  await answer('yes')
  assert.equal(pending, 10)
  assert.equal(user.credit, 4)
  assert.equal(recipient.credit, 0)
})
