const xppercredit = 350
let handler = async (m, { conn, command, args }) => {
  const all = /buyall$/i.test(command)
  const count = all
    ? Math.floor(global.db.data.users[m.sender].exp / xppercredit)
    : Number(args[0] ?? 1)
  if (all && count === 0) return conn.reply(m.chat, 'No XP available for this purchase.', m)
  if (!Number.isSafeInteger(count) || count < 1)
    return conn.reply(m.chat, 'Enter a positive whole number.', m)
  if (global.db.data.users[m.sender].exp >= xppercredit * count) {
    global.db.data.users[m.sender].exp -= xppercredit * count
    global.db.data.users[m.sender].credit += count
    conn.reply(
      m.chat,
      `
┌─「 *PAYMENT NOTE* 」
‣ *Nominal purchase* : + ${count} 
‣ *Spent* : -${xppercredit * count} XP
└──────────────`,
      m
    )
  } else
    conn.reply(
      m.chat,
      `❎ Sorry, you don't have enough *XP* to buy *${count}* Gold\n\n You can get *XP* using the commands from the *games and economy menu*`,
      m
    )
}
handler.help = ['buy', 'buyall']
handler.tags = ['economy']
handler.command = ['buy', 'buyall']

handler.disabled = false

export default handler
