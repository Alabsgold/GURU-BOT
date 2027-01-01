import test from 'node:test'
import assert from 'node:assert/strict'
import Game from '../lib/tictactoe.js'

for (const moves of [[0,3,1,4,2], [0,3,1,4,8,5], [0,1,2,4,3,5,7,6,8]]) {
  test('freeze completed board ' + moves.join(','), () => {
    const game = new Game()
    moves.forEach((pos, i) => assert.equal(game.turn(Boolean(i % 2), pos), 1))
    const before = game.render()
    assert.equal(game.turn(moves.length % 2, 6), -3)
    assert.deepEqual(game.render(), before)
    assert.equal(game.turns, moves.length)
  })
}
test('invalid positions never claim a cell', () => {
  const game = new Game()
  for (const pos of [0.5, NaN, -1, 9]) {
    assert.equal(game.turn(0, pos), -1)
    assert.equal(game.turn(0, 1, pos), -1)
    assert.throws(() => Game.toBinary(pos, 1))
  }
  assert.equal(game.board, 0)
  assert.equal(game.turn(0, 2, 1), 1)
  assert.equal(game.turn(1, 5), 0)
})
