import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/cmd-set.js'

test('Save byte-array sticker hashes under the same key used for lookup', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.db.data.sticker = {}
  m.quoted = { fileSha256: new Uint8Array([1, 2, 3]) }
  await run({ text: 'hello' })
  const saved = global.db.data.sticker.AQID
  assert.equal(saved?.text, 'hello')
  saved.locked = true
  m.quoted.fileSha256 = Buffer.from([1, 2, 3])
  await assert.rejects(run({ text: 'changed' }))
  assert.equal(saved.text, 'hello')
})
