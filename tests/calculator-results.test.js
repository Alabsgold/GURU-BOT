import test from 'node:test'
import assert from 'node:assert/strict'
import calculate from '../plugins/tools-calc.js'

for (const [text, expected] of [['4--2', 6], ['7-7', 0], ['0', 0], ['1.5×2', 3], ['6÷2', 3]]) {
  test(text, async () => {
    const replies = []
    await calculate({ chat: 'test', reply: value => replies.push(value) }, { conn: {}, text })
    assert.deepEqual(replies, [`*${text}* = _${expected}_`])
  })
}
test('reject malformed and non-finite expressions', async () => {
  for (const text of ['', '1/0', '0/0', '1.2.3', '2abc3']) {
    await assert.rejects(calculate({ reply: () => {} }, { conn: {}, text }))
  }
})
