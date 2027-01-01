import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/cmd-list.js'

test('List saved commands without requiring mentions', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.db.data.sticker = { a: { text: 'hello' }, b: { text: 'world', mentionedJid: ['b'] } }
  conn.reply = (_, text, quoted, options) => replies.push(options.mentions)
  await run()
  assert.deepEqual(replies, [['b']])
})
