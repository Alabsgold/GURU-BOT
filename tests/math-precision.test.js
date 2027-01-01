import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/game-math.js'

test('Keep high-difficulty maths questions within exact integer range', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  conn.reply = async () => ({ id: 'q' })
  t.mock.method(global, 'setTimeout', () => 1)
  for (const mode of ['impossible', 'impossible2']) {
    const samples = [0.97, 0.94, 0.2]
    const random = t.mock.method(Math, 'random', () => samples.shift())
    await run({ args: [mode] })
    const [, question] = conn.math.room
    random.mock.restore()
    const [left, op, right] = question.str.split(' ')
    const result = BigInt(question.result)
    assert.ok(Number.isSafeInteger(question.result))
    assert.ok(Number.isSafeInteger(Number(left)))
    if (op === '×') assert.equal(BigInt(left) * BigInt(right), result)
    else assert.equal(result * BigInt(right), BigInt(left))
    delete conn.math.room
  }
})
