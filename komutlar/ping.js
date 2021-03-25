module.exports = {
    kod: "ping",
    async run (client, message, args) {
      const { MessageEmbed } = require('discord.js')
      const embed = new MessageEmbed()
      .setTitle('Ping Ölçülüyor')
      .addField('Efenim Reisin Pingi:', client.ws.ping + ' ms')
      .addField('Mesaj Gecikme Süresi:', `${Date.now() - message.createdTimestamp}`)
      message.channel.send(embed)
    }
}
