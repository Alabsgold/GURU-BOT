import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/cmd-del.js'

test('Delete quoted sticker commands using the stored key', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  const bytes = Buffer.from('example')
  const key = bytes.toString('base64')
  const sticker = global.db.data.sticker = { [key]: { locked: true } }
  m.quoted = { fileSha256: bytes }
  await assert.rejects(run())
  assert.ok(sticker[key])
  sticker[key].locked = false
  await run()
  assert.equal(sticker[key], undefined)
})
