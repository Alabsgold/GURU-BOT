import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../lib/queque.js'

test('Respect falsy item IDs when removing queue entries', async t => {
  const queue = new handler()
  queue.add('first')
  queue.add('')
  assert.throws(() => queue.unqueue(''), /not first/)
  assert.equal(queue.first(), 'first')
  queue.unqueue()
  queue.unqueue('')
  assert.ok(queue.isEmpty())
  queue.add(0)
  queue.unqueue()
  assert.ok(queue.isEmpty())
})
