export async function before(m, { match } = {}) {
  const chat = global.db.data.chats[m.chat]
  if (!chat.autotype) return

  const prefix = match?.[0]?.[0]
  const text = m.text ?? ''
  const command = prefix != null && text.startsWith(prefix)
    ? text.slice(prefix.length).trim().split(/\s+/)[0].toLowerCase()
    : ''
  const commands = Object.values(global.plugins)
    .filter(plugin => plugin?.command && !plugin.disabled)
    .flatMap(plugin => plugin.command)
  const matched = command && commands.some(cmd =>
    cmd instanceof RegExp ? new RegExp(cmd).test(command) : cmd === command
  )
  const presenceStatus = matched ? 'composing' : 'available'

  if (presenceStatus) await this.sendPresenceUpdate(presenceStatus, m.chat)
}

export const disabled = false
