module.exports = {
  kod: "kanalsil",
  async run (client, message, args) {
    if (!message.member.hasPermission('ADMINISTRATOR')) return message.channel.send('Buna İzniniz Yok!')
    let kanal = message.mentions.channels.first()
    kanal.delete()
  }
}
