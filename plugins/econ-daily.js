const free = 2000
const prem = 5000

let handler = async (m, { conn, isPrems }) => {
  let time = global.db.data.users[m.sender].lastclaim + 86400000
  if (new Date() - global.db.data.users[m.sender].lastclaim < 86400000)
    throw `You have already claimed your daily gold recently. Claim again in *${msToTime(time - new Date())}* `
  global.db.data.users[m.sender].credit += isPrems ? prem : free
  m.reply(`🎉 *${isPrems ? prem : free} gold has been added to your wallet*`)
  global.db.data.users[m.sender].lastclaim = new Date() * 1
}
handler.help = ['daily']
handler.tags = ['economy']
handler.command = ['daily']

export default handler

function msToTime(duration) {
  duration = Math.ceil(duration / 1000) * 1000
  let seconds = Math.floor((duration / 1000) % 60),
    minutes = Math.floor((duration / (1000 * 60)) % 60),
    hours = Math.floor(duration / 3600000)

  hours = hours < 10 ? '0' + hours : hours
  minutes = minutes < 10 ? '0' + minutes : minutes
  seconds = seconds < 10 ? '0' + seconds : seconds

  return hours + ' Hours ' + minutes + ' Minutes ' + seconds + ' Seconds'
}
