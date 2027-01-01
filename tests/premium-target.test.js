import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/owner-addprem.js'

test('Check the premium recipient before changing the member list', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.prems = []
  m.isGroup = true
  m.mentionedJid = ['123@s.whatsapp.net']
  await assert.rejects(run())
  assert.deepEqual(global.prems, [])
  global.db.data.users['123@s.whatsapp.net'] = { name: 'Test' }
  m.quoted = { sender: m.mentionedJid[0] }
  delete m.mentionedJid
  await run()
  assert.deepEqual(global.prems, ['123'])
})
