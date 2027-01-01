let handler = async (m, { conn, text }) => {
  let who
  if (m.isGroup) who = m.mentionedJid[0]
  else who = m.chat
  if (!who) throw '✳️ tag the user'
  let txt = text.replace('@' + who.split`@`[0], '').trim()
  if (!txt) throw '✳️ Enter the amount of *Gold* you want to add'
  const dmt = Number(txt)
  if (!/^\d+$/.test(txt) || !Number.isSafeInteger(dmt) || dmt < 1)
    throw 'Enter a positive whole gold amount.'
  const users = global.db.data.users
  if (!users[who]) throw 'User not found.'
  if (!Number.isSafeInteger(users[who].credit + dmt)) throw 'Invalid gold total.'
  users[who].credit += dmt

  await m.reply(`≡ *Gold ADDED*
┌──────────────
▢ *Total:* ${dmt}
└──────────────`)
  conn.fakeReply(m.chat, `▢ Did you receive \n\n *+${dmt}* Gold`, who, m.text)
}

handler.help = ['addgold <@user>']
handler.tags = ['economy']
handler.command = ['addgold']
handler.rowner = true

export default handler
