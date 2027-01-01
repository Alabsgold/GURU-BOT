import test from 'node:test'
import assert from 'node:assert/strict'
import { all as handler } from '../plugins/_getmsg.js'

test('Ignore missing and inherited saved-message entries', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  m.chat = 'user@s.whatsapp.net'
  m.key = { remoteJid: m.chat }
  global.db.data.chats = { [m.chat]: {} }
  global.db.data.msgs = { hello: { text: 'world' } }
  conn.serializeM = value => ({ copyNForward: () => replies.push(value.text) })
  m.text = 'constructor'
  await handler.call(conn, m)
  m.text = 'hello'
  await handler.call(conn, m)
  delete global.db.data.msgs
  await handler.call(conn, m)
  assert.deepEqual(replies, ['world'])
})
