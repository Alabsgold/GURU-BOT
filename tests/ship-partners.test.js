import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/fun-ship.js'

test('Stop ship from retrying forever in a one-member group', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  let draws = 0
  // Bound retries so this test also terminates with the old selection loop.
  Object.defineProperty(Array.prototype, 'getRandom', {
    configurable: true,
    value() {
      if (++draws > 3) throw Error('No eligible partner')
      return this[0]
    },
  })
  t.after(() => { delete Array.prototype.getRandom })
  const participants = [{ id: 'a' }]
  await run({ groupMetadata: { participants } })
  assert.match(replies.pop(), /No other/)
  participants.push({ id: 'b' })
  await run({ groupMetadata: { participants } })
  assert.match(replies.pop(), /@a .*@b/)
})
