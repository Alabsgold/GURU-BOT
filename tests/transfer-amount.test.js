import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-give-gold.js'

test('Reject invalid in-game transfers before requesting confirmation', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.credit = 20
  global.db.data.users.b = { credit: 0 }
  m.mentionedJid = ['b']
  let timers = 0
  t.mock.method(global, 'setTimeout', () => { timers++ })
  for (const amount of [undefined, '-4', '0', 'bad', '1.5']) {
    await run({ args: ['credit', amount] })
    assert.equal(timers, 0)
  }
  await run({ args: ['credit', '10'] })
  assert.equal(timers, 1)
})
