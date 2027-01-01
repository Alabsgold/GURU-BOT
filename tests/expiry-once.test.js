import test from 'node:test'
import assert from 'node:assert/strict'
import { all as handler } from '../plugins/_expired-gp.js'

test('Avoid duplicate leave attempts when group expiry runs concurrently', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  m.isGroup = true
  const chat = { expired: 1 }
  global.db.data.chats = { room: chat }
  conn.user = { name: 'Test' }
  conn.groupLeave = async () => { throw Error('offline') }
  await assert.rejects(handler.call(conn, m))
  assert.equal(chat.expired, 1)
  let exits = 0
  conn.groupLeave = async () => { exits++ }
  await Promise.all([handler.call(conn, m), handler.call(conn, m)])
  assert.equal(exits, 1)
  assert.equal(chat.expired, null)
})
