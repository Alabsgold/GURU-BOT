import test from 'node:test'
import assert from 'node:assert/strict'
import maths from '../plugins/game-math.js'

for (const [sample, divisor] of [[0.5, 1], [0.25, -5], [0.75, 5]]) {
  test('easy division with divisor ' + divisor, async t => {
    const samples = [0.65, sample, 0.3]
    t.mock.method(Math, 'random', () => samples.shift())
    const conn = { reply: async () => ({ id: 'question' }) }
    await maths({ chat: 'room' }, { conn, args: ['easy'] })
    const [, question, , timer] = conn.math.room
    clearTimeout(timer)
    assert.equal(question.str, `${3 * divisor} ÷ ${divisor}`)
    assert.equal(question.result, 3)
  })
}
