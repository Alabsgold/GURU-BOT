import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gc-setdesc.js'

test('Avoid clearing the group description on an empty command', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  conn.groupUpdateDescription = (_, description) => replies.push(description)
  await assert.rejects(run({ args: [] }))
  assert.equal(handler.command.test('resetdesc'), false)
  assert.equal(handler.command.test('setdesk'), true)
  await run({ args: ['Welcome', 'everyone'] })
  assert.equal(replies[0], 'Welcome everyone')
})
