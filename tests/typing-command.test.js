import test from 'node:test'
import assert from 'node:assert/strict'
import { before as handler } from '../plugins/_AlwaysOnline.js'

test('Match command tokens instead of substrings for typing status', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  global.db.data.chats = { room: { autotype: true } }
  global.plugins = { work: { command: ['w'] }, vote: { command: /^poll$/i } }
  conn.sendPresenceUpdate = async status => replies.push(status)
  for (const text of ['how are you', '/POLL yes no', '/w', '/wrong']) {
    m.text = text
    await handler.call(conn, m, { match: [/^\//.exec(text)] })
  }
  assert.deepEqual(replies, ['available', 'composing', 'composing', 'available'])
})
