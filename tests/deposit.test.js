import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-deposit.js'

test('Stop invalid deposits from moving wallet gold', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.credit = 5
  user.bank = 0
  for (const arg of ['0', '-1', '2abc', '1.5']) {
    await run({ command: 'dep', args: [arg] })
    assert.equal(user.credit, 5)
  }
  await run({ command: 'dep', args: ['2'] })
  assert.equal(user.bank, 2)
  await run({ command: 'depall', args: [] })
  assert.equal(user.credit, 0)
  assert.equal(user.bank, 5)
})
