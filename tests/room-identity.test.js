import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/game-tictactoe.js'

test('Prevent simultaneous tictactoe rooms from overwriting each other', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  const RealDate = Date
  class FixedDate extends RealDate { constructor() { super(12345) } }
  conn.parseMention = () => []
  try {
    global.Date = FixedDate
    await run({ text: 'first' })
    m.sender = 'b'
    await run({ text: 'second' })
  } finally {
    global.Date = RealDate
  }
  assert.deepEqual(Object.values(conn.game).map(room => room.name), ['first', 'second'])
})
