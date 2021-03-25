const play = require('discordjs-ytdl')
const { MessageEmbed } = require('discord.js')
module.exports = {
  kod: "play",
  async run (client, message, args){
    if(message.member.voice.channel){
      const embed = new MessageEmbed()
      .setTitle('Şarkı bulundu')
      .setColor('BLUE')
      .setFooter(message.author.tag, message.author.displayAvatarURL({dynamic: true}))
      const connection = await message.member.voice.channel.join()
      play.play(connection, args.join(" "), 'AIzaSyDuEvNcvJ-brSbhhXHajcl9aVHkK56ujkU')
      let title = play.title(args.join(" "), 'AIzaSyDuEvNcvJ-brSbhhXHajcl9aVHkK56ujkU')
title.then(titlee => embed.addField('Video Adı: ', titlee))
let kanal = play.channel(args.join(" "), 'AIzaSyDuEvNcvJ-brSbhhXHajcl9aVHkK56ujkU')
kanal.then(titlee => embed.addField('Kanal Adı: ', titlee))
let id = play.id(args.join(" "), 'AIzaSyDuEvNcvJ-brSbhhXHajcl9aVHkK56ujkU')
id.then(titlee => embed.addField('Video Idsi: ', titlee))
setTimeout(function () {
  message.channel.send(embed)
}, 2500);
    } else {
      message.reply('Bir Sesli kanala katıl !')
    }
  }
}
