import test from 'node:test'
import assert from 'node:assert/strict'
import { before as handler } from '../plugins/games_tictactoe.js'

test('Settle completed tic-tac-toe rounds before sending the final reply', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const { default: Game } = await import('../lib/tictactoe.js')
  user.exp = 0
  global.db.data.users.b = { exp: 0 }
  const room = { id: 'tictactoe1', game: new Game('a', 'b'), state: 'PLAYING', x: 'room', o: 'room' }
  conn.game = { [room.id]: room }
  conn.parseMention = () => []
  m.text = 'surrender'
  await Promise.all([handler.call(conn, m), handler.call(conn, m)])
  assert.equal(user.exp, 99)
  assert.equal(global.db.data.users.b.exp, 4999)
  assert.deepEqual(conn.game, {})
  assert.equal(replies.length, 1)
})
