module.exports = {
  kod: "öner",
  async run (client, message, args) {
    const önerimesajı = message.content.split(' ').slice(1)
    const öneri = önerimesajı.join(" ")
    const kanal = client.channels.cache.find(ch => ch.id === '823567204863705099')
    kanal.send(öneri + ' - ' + message.author.tag)
    message.channel.send('Öneriniz Alınmıştır :)')
  }
}
