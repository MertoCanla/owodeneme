module.exports = {
  kod: "arda",
  async run (client, message, args) {
    const Discord = require('discord.js');
    const embed = new Discord.MessageEmbed()
    .setTitle('Hawli Sözler Yapılır')
    .setDescription('Kardej dediklerimiz kayyeş omuş')
    .setAuthor('Şekerci Dayı')
    .addField('Hawli Arda', 'Discord')
    .addField('Gökbörü yol göster!', [
      'Gökbörü:Tm'
    ])
    .setThumbnail('https://cdn.discordapp.com/attachments/815959202673459242/822844003618914314/U-beyaz-kurt-hayvanlar-kanvas-tablo1449190991-800.jpg')
    .setColor("BLUE")
    .setFooter("Doping Hafıza")
    .setImage("https://cdn.discordapp.com/attachments/815959202673459242/822844003618914314/U-beyaz-kurt-hayvanlar-kanvas-tablo1449190991-800.jpg")
    message.channel.send(embed)
  }
}
