import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gc-setname.js'

test('Wait for group renames and report rejected updates', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  const opts = { text: 'New name', args: ['New', 'name'] }
  conn.groupUpdateSubject = () => {
    const failure = Promise.reject(Error('offline'))
    failure.catch(() => {})
    return failure
  }
  await assert.rejects(run(opts), error => /Could not update/.test(error))
  conn.groupUpdateSubject = (_, subject) => replies.push(subject)
  await run(opts)
  assert.deepEqual(replies, ['New name'])
})
