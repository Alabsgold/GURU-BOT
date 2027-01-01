import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/_autobio.js'

test('Use local uptime for automatic bios without a parent process', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  global.db.data.settings = { bot: { autoBio: true } }
  conn.user = { jid: 'bot' }
  conn.updateProfileStatus = async text => replies.push(text)
  t.mock.method(process, 'uptime', () => 90060)
  await handler.all.call(conn, {})
  assert.match(replies[0], /01 Day.*01 Hour.*01 Minute/)
})
