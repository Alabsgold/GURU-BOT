let handler = m => m
handler.all = async function (m) {
  let setting = global.db.data.settings[this.user.jid]

  let bot = global.db.data.settings[this.user.jid] || {}
  if (bot.autoBio) {
    let _muptime = process.uptime() * 1000
    if (process.connected && process.send) {
      const seconds = await new Promise(resolve => {
        const finish = value => {
          clearTimeout(timer)
          process.off('message', finish)
          resolve(value)
        }
        const timer = setTimeout(finish, 1000)
        process.once('message', finish)
        process.send('uptime', error => { if (error) finish() })
      })
      if (Number.isFinite(seconds)) _muptime = seconds * 1000
    }
    let muptime = clockString(_muptime)
    let bio = `\n🟢 Time Active ${muptime}\n\n ┃ 💎  By GURU`
    await this.updateProfileStatus(bio).catch(_ => _)
    setting.status = new Date() * 1
  }
}
export default handler

function clockString(ms) {
  let d = isNaN(ms) ? '--' : Math.floor(ms / 86400000)
  let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000) % 24
  let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
  let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
  return [d, ' Day(s) ️', h, ' Hour(s) ', m, ' Minute(s)']
    .map(v => v.toString().padStart(2, 0))
    .join('')
}
