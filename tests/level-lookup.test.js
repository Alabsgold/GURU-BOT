import test from 'node:test'
import assert from 'node:assert/strict'
import { findLevel as handler } from '../lib/levelling.js'

test('Bound XP level lookup and handle zero XP consistently', async t => {
  assert.equal(handler(0, 69), 0)
  assert.ok(Number.isNaN(handler(500, 0)))
  assert.ok(Number.isNaN(handler(500, -1)))
  const { xpRange } = await import('../lib/levelling.js')
  for (const level of [1, 2, 10, 1000, 100000]) {
    const { min, max } = xpRange(level, 69)
    assert.equal(handler(min - 1, 69), level - 1)
    assert.equal(handler(min, 69), level)
    assert.equal(handler(max, 69), level)
    assert.equal(handler(max + 1, 69), level + 1)
  }
})
