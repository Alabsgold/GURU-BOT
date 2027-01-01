let toM = a => '@' + a.split('@')[0]
function handler(m, { groupMetadata }) {
  const a = m.sender
  const candidates = groupMetadata.participants.map(v => v.id).filter(id => id !== a)
  if (!candidates.length) return m.reply('No other participant is available.')
  const b = candidates[Math.floor(Math.random() * candidates.length)]
  m.reply(`${toM(a)} ❤️ ${toM(b)}\nCongratulations 💖🍻`, null, {
    mentions: [a, b],
  })
}
handler.help = ['ship']
handler.tags = ['fun']
handler.command = ['ship']

handler.group = true

export default handler
