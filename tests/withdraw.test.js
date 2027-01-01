import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-withdraw.js'

test('Restore the with alias and reject malformed withdrawals', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.bank = 5
  user.credit = 0
  for (const arg of ['0', '-1', '2abc', '1.5']) {
    await run({ command: 'with', args: [arg] })
    assert.equal(user.bank, 5)
  }
  await run({ command: 'with', args: ['2'] })
  assert.equal(user.credit, 2)
  await run({ command: 'withall', args: [] })
  assert.equal(user.bank, 0)
  assert.equal(user.credit, 5)
})
