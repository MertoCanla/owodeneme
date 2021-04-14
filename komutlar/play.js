const player = require('discordjs-ytdl-advanced')
const { MessageEmbed } = require('discord.js')
module.exports = {
  kod: "play",
  async run (client, message, args){
    if (!args[0]) return message.channel.send("Lütfen şarkı adı giriniz !");
    if (message.member.voice.channel){
      const connection = await message.member.voice.channel.join()
      const şarkı = await player(args.join(" "))
      şarkı.play(connection)
      message.channel.send(şarkı.title)
    } else {
      message.reply("Bir sesli kanala katıl!")
    }
  }
}
