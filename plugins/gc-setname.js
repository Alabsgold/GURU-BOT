let handler = async (m, { conn, text }) => {
  const subject = text?.trim()
  if (!subject) throw '*ENTER THE NAME YOU WANT TO BE THE NEW GROUP NAME*'
  try {
    await conn.groupUpdateSubject(m.chat, subject)
  } catch {
    throw '*Could not update the group name. Check the name and bot permissions.*'
  }
}
handler.help = ['setname <text>']
handler.tags = ['group']
handler.command = /^(setname)$/i
handler.group = true
handler.admin = true
export default handler
