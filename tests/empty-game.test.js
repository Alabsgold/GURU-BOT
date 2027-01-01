import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/game-delsttt.js'

test('Handle tictactoe reset before any room exists', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  await run()
  assert.match(replies.pop(), /not in game/)
  conn.game = { other: {}, tictactoe1: { id: 'tictactoe1', game: { playerX: 'a' } } }
  await run()
  assert.deepEqual(conn.game, { other: {} })
})
