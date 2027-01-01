import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/main-list.js'

test('Register the existing anime menu with the command dispatcher', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.db.data.users.a = {}
  assert.ok(handler.command.includes('animemenu'))
  assert.ok(handler.help.includes('animemenu'))
  m.react = () => {}
  conn.sendFile = (_, image, file, caption) => replies.push(caption)
  await run({ command: 'animemenu', usedPrefix: '/' })
  assert.ok(replies[0].includes('/toanime'))
})
