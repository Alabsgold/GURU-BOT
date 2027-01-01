//import db from '../lib/database.js'

let handler = async (m, { conn, text }) => {
  let who
  if (m.isGroup) who = m.mentionedJid[0]
  else who = m.chat
  if (!who) throw '✳️ Tag the user'
  let txt = text.replace('@' + who.split`@`[0], '').trim()
  if (!txt) throw '✳️ Enter the amount of *XP* you want to add'
  const xp = Number(txt)
  if (!/^\d+$/.test(txt) || !Number.isSafeInteger(xp) || xp < 1)
    throw 'Enter a positive whole XP amount.'
  const users = global.db.data.users
  if (!users[who]) throw 'User not found.'
  if (!Number.isSafeInteger(users[who].exp + xp)) throw 'Invalid XP total.'
  users[who].exp += xp

  await m.reply(`≡ *XP ADDED*
┌──────────────
▢  *Total:* ${xp}
└──────────────`)
  conn.fakeReply(m.chat, `▢ Did you recieve \n\n *+${xp} XP*`, who, m.text)
}

handler.help = ['addxp <@user>']
handler.tags = ['economy']
handler.command = ['addxp']
handler.rowner = true

export default handler
