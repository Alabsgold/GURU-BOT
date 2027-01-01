import test from 'node:test'
import assert from 'node:assert/strict'
import { all as handler } from '../plugins/_autoReply.js'

test('Limit the group rental auto-reply to WhatsApp invitations', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  m.react = () => {}
  conn.sendMessage = async chat => replies.push(chat)
  for (const text of ['https://chat.example.org', 'open this link please']) {
    m.text = text
    await handler.call(conn, m)
  }
  m.text = 'https://chat.whatsapp.com/ExampleInvite'
  await handler.call(conn, m)
  assert.deepEqual(replies, ['room'])
})
