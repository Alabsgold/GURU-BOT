import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-settings.js'

test('Only send supported group announcement settings', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  conn.groupSettingUpdate = (_, mode) => replies.push(mode)
  await assert.rejects(run({ args: ['constructor'] }))
  assert.deepEqual(replies, [])
  for (const mode of ['Open', 'close']) await run({ args: [mode] })
  assert.deepEqual(replies, ['not_announcement', 'announcement'])
})
