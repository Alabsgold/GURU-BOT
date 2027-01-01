import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-convertGold.js'

test('Prevent invalid gold orders from spending XP', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.exp = 1750
  user.credit = 0
  for (const arg of ['0', '-1', '2abc', '1.5']) {
    await run({ command: 'buy', args: [arg] })
    assert.equal(user.exp, 1750)
  }
  await run({ command: 'buy', args: ['2'] })
  assert.equal(user.credit, 2)
  await run({ command: 'buyall', args: [] })
  assert.equal(user.exp, 0)
  assert.equal(user.credit, 5)
})
