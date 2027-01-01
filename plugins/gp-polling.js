let handler = async (m, { conn, text, args, usedPrefix, command }) => {
  const [question, ...a] = text.split('|').map(part => part.trim())
  if (!question || a.length < 2 || a.some(option => !option)) throw 'Format\n' + usedPrefix + command + ' hello |yes|no'
  if (a.length > 12) throw 'Too many options, Format\n' + usedPrefix + command + ' hello |yes|no'
  // Check for duplicate options in the poll.
  if (checkDuplicate(a)) throw 'Duplicate options in the message!'
  let cap = '*Polling Request By* ' + m.name + '\n*Message:* ' + question

  const pollMessage = {
    name: cap,
    values: a,
    multiselect: false,
    selectableCount: 1,
  }

  await conn.sendMessage(m.chat, {
    poll: pollMessage,
  })
}

handler.help = ['poll question|option|option']
handler.tags = ['group']
handler.command = /^po(l((l?ing|ls)|l)|ols?)$/i

export default handler

// Function to check for duplicate elements in an array.
function checkDuplicate(arr) {
  return new Set(arr).size !== arr.length
}
