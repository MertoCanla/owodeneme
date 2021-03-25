module.exports = {
  kod: "rololuştur",
  async run (client, message, args) {
    if (!message.member.hasPermission('ADMINISTRATOR')) return message.channel.send('Bunu yapmaya yetkin yok!')
    message.guild.roles.create({ data: { name: "DenemeRolü", color: "BLUE", permissions: ["MANAGE_CHANNELS", "MANAGE_MESSAGES"]}})
    message.channel.send('Rol oluşturuldu')
  }
}
