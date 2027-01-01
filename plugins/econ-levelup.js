import { findLevel, xpRange } from '../lib/levelling.js'

let handler = async (m, { conn }) => {
  let name = conn.getName(m.sender)
  let pp = await conn
    .profilePictureUrl(m.sender, 'image')
    .catch(_ => 'https://i.imgur.com/whjlJSf.jpg')
  let user = global.db.data.users[m.sender]
  let background = 'https://i.ibb.co/4YBNyvP/images-76.jpg' // Fixed background URL

  const earned = findLevel(user.exp, global.multiplier)
  if (!Number.isFinite(earned) || earned <= user.level) {
    const { min, max } = xpRange(user.level, global.multiplier)
    const xp = max + 1 - min
    let txt = `
┌───⊷ *LEVEL*
▢ Number : *${name}*
▢ Level : *${user.level}*
▢ XP : *${user.exp - min}/${xp}*
▢ Role : *${user.role}*
└──────────────

Hey there, ${name}! You're not ready to level up just yet. It seems like you need to munch up *${max + 1 - user.exp}* more XP to level up and reach new heights! Keep going, and the bots will be singing your praises soon! 🚀
`.trim()

    try {
      let imgg = `https://wecomeapi.onrender.com/rankup-image?username=${encodeURIComponent(name)}&currxp=${user.exp - min}&needxp=${xp}&level=${user.level}&rank=${encodeURIComponent(pp)}&avatar=${encodeURIComponent(pp)}&background=${encodeURIComponent(background)}`
      await conn.sendFile(m.chat, imgg, 'level.jpg', txt, m)
    } catch (e) {
      m.reply(txt)
    }
  } else {
    const previous = user.level
    user.level = earned
    user.role = global.rpg.role(earned).name
    let str = `
┌─⊷ *LEVEL UP*
▢ Previous level : *${previous}*
▢ Current level : *${user.level}*
▢ Role : *${user.role}*
└──────────────

Woo-hoo, ${name}! You've soared to new heights and reached level ${user.level}! 🎉 Time to celebrate! 🎊
Your newfound power will strike fear into the hearts of trolls, and the bots will bow before your command! Keep up the incredible work, and who knows what epic adventures await you next! 🌟
`.trim()

    try {
      let img = `https://wecomeapi.onrender.com/levelup-image?avatar=${encodeURIComponent(pp)}`
      await conn.sendFile(m.chat, img, 'levelup.jpg', str, m)
    } catch (e) {
      m.reply(str)
    }
  }
}

handler.help = ['levelup']
handler.tags = ['economy']
handler.command = ['lvl', 'levelup', 'level']

export default handler
