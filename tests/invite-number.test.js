import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-invite.js'

test('Validate group invitation numbers before requesting a link', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  let requests = 0
  conn.groupInviteCode = async () => { requests++; return 'sample' }
  conn.reply = address => replies.push(address)
  for (const text of ['1e6', '-123', '123.45', '   ']) await assert.rejects(run({ text }))
  assert.equal(requests, 0)
  await run({ text: '1234567890' })
  assert.equal(replies[0], '1234567890@s.whatsapp.net')
})
