import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/tools-readmore.js'

test('Preserve all text after the first readmore separator', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  await run({ text: 'before|one|two||three' })
  assert.equal(replies.pop(), 'before' + '\u200e'.repeat(4001) + 'one|two||three')
})
