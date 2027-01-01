import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-polling.js'

test('Validate trimmed poll options before sending', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  conn.sendMessage = (_, { poll }) => replies.push(poll.values)
  for (const text of ['Q|yes| yes ', 'Q| |no', ' |yes|no', 'Q|only']) {
    await assert.rejects(run({ text }))
  }
  await run({ text: 'Q | yes | no' })
  assert.deepEqual(replies, [['yes', 'no']])
})
