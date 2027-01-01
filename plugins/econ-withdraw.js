const xppercredit = 1
let handler = async (m, { conn, command, args }) => {
  const all = /^(wt|with|withdraw)all$/i.test(command)
  const count = all
    ? Math.floor(global.db.data.users[m.sender].bank / xppercredit)
    : Number(args[0] ?? 1)
  if (all && count === 0) return conn.reply(m.chat, 'No gold available to transfer.', m)
  if (!Number.isSafeInteger(count) || count < 1)
    return conn.reply(m.chat, 'Enter a positive whole number.', m)
  if (global.db.data.users[m.sender].bank >= xppercredit * count) {
    global.db.data.users[m.sender].bank -= xppercredit * count
    global.db.data.users[m.sender].credit += count
    conn.reply(m.chat, `Transferred 🪙 ${count} gold in your wallet`, m)
  } else
    conn.reply(
      m.chat,
      `🟥 *You don't have sufficient amount of gold in your bank to make this transaction*`,
      m
    )
}
handler.help = ['withdraw']
handler.tags = ['economy']
handler.command = ['withdraw', 'with', 'withdrawall', 'withall', 'wt', 'wtall']

handler.disabled = false

export default handler
