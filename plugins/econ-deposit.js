const xpperbank = 1
let handler = async (m, { conn, command, args }) => {
  const all = /depall$/i.test(command)
  const count = all
    ? Math.floor(global.db.data.users[m.sender].credit / xpperbank)
    : Number(args[0] ?? 1)
  if (all && count === 0) return conn.reply(m.chat, 'No gold available to transfer.', m)
  if (!Number.isSafeInteger(count) || count < 1)
    return conn.reply(m.chat, 'Enter a positive whole number.', m)
  if (global.db.data.users[m.sender].credit >= xpperbank * count) {
    global.db.data.users[m.sender].credit -= xpperbank * count
    global.db.data.users[m.sender].bank += count
    conn.reply(m.chat, `You have transferred 🪙 ${count} gold to your bank`, m)
  } else
    conn.reply(
      m.chat,
      `🟥 *You don't have sufficient amount of gold in your wallet to make this transaction*`,
      m
    )
}
handler.help = ['deposit']
handler.tags = ['economy']
handler.command = ['deposit', 'dep', 'depall']

handler.disabled = false

export default handler
