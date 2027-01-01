import test from 'node:test'
import assert from 'node:assert/strict'
import levelup from '../plugins/econ-levelup.js'
import { xpRange } from '../lib/levelling.js'

async function run(level, exp) {
  const user = { level, exp, role: 'old' }
  global.db = { data: { users: { player: user } } }
  global.multiplier = 69
  global.rpg = { role: n => ({ name: 'rank ' + n }) }
  const replies = []
  const conn = {
    getName: () => 'Player',
    profilePictureUrl: async () => 'avatar',
    sendFile: async () => { throw Error('offline') },
  }
  await levelup({ sender: 'player', reply: message => replies.push(message) }, { conn })
  return { user, message: replies[0] }
}

test('manual level up awards all earned levels and refreshes rank', async () => {
  const { user, message } = await run(2, xpRange(5, 69).min)
  assert.equal(user.level, 5)
  assert.equal(user.role, 'rank 5')
  assert.match(message, /Previous level : \*2\*/)
  assert.match(message, /Current level : \*5\*/)
})

test('last XP of current level is still one short', async () => {
  const { user, message } = await run(2, xpRange(2, 69).max)
  assert.equal(user.level, 2)
  assert.match(message, /\*1\* more XP/)
})
