//import db from '../lib/database.js'

let handler = async (m, { text }) => {
  let hash = text
  if (m.quoted && m.quoted.fileSha256) hash = Buffer.from(m.quoted.fileSha256).toString('base64')
  if (!hash) throw `✳️ Enter the command name`
  let sticker = global.db.data.sticker
  if (!sticker?.[hash]) throw 'Command not found'
  if (sticker[hash].locked) throw `✳️ You can not delete this command`
  delete sticker[hash]
  m.reply(`✅ Command eliminated`)
}

handler.help = ['cmd'].map(v => 'del' + v + ' <text>')
handler.tags = ['cmd']
handler.command = ['delcmd']
handler.owner = true

export default handler
