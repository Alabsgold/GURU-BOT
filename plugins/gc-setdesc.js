let handler = async (m, { conn, args }) => {
  const description = args.join(' ').trim()
  if (!description) throw 'Enter a group description.'
  await conn.groupUpdateDescription(m.chat, description)
  m.reply('*✅Success changing The description of the group*')
}
handler.help = ['Setdesc <text>']
handler.tags = ['group']
handler.command = /^(setdesk|setdesc)$/i
handler.group = true
handler.admin = true
handler.botAdmin = true
export default handler
