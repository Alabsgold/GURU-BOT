import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-chickenfight.js'

test('Apply the game cooldown on wins and report the actual reward', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  Object.assign(user, { credit: 500, chicken: 1 })
  t.mock.method(Math, 'random', () => 0.8)
  const opts = { args: ['100'] }
  await run(opts)
  assert.equal(user.credit, 600)
  assert.match(replies[0], /100 gold/)
  await assert.rejects(run(opts))
  assert.equal(user.credit, 600)
})
