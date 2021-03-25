module.exports = {
  kod: "ban",
  async run (client, message, args) {
    if (!message.member.hasPermission('ADMINISTRATOR')) return message.channel.send('Bunu yapmaya yetkin yok!')
    const args1 = message.content.split(' ').slice(2)
    const neden = args1.join(" ")
    const { MessageEmbed } = require('discord.js')
    const user = message.mentions.users.first();
    // If we have a user mentioned
    if (user) {
      // Now we get the member from the user
      const member = message.guild.member(user);
      // If the member is in the guild
      if (member) {
        /**
         * Ban the member
         * Make sure you run this on a member, not a user!
         * There are big differences between a user and a member
         * Read more about what ban options there are over at
         * https://discord.js.org/#/docs/main/master/class/GuildMember?scrollTo=ban
         */
        member
          .ban({
            reason: 'They were bad!',
          })
          .then(() => {
            // We let the message author know we were able to ban the person
            const kanal = message.guild.channels.cache.find(ch => ch.name === 'log-kanalı')
            const embed = new MessageEmbed()
            .setTitle('Banlanmıştır.')
            .setDescription('Olay: `Ban`')
            .addField('Kişi:', member)
            .addField('Neden:', neden)
            kanal.send(embed)
          })
          .catch(err => {
            // An error happened
            // This is generally due to the bot not being able to ban the member,
            // either due to missing permissions or role hierarchy
            message.reply('Bu kullanıcıyı banlıyamıyorum.Bu hata neden girilmediğinde de çıkabilir.');
            // Log the error
            console.error(err);
          });
      } else {
        // The mentioned user isn't in this guild
        message.reply("That user isn't in this guild!");
      }
    } else {
      // Otherwise, if no user was mentioned
      message.reply("Banlanılıcak kişiyi etiketlemedin!");
    }
   }
 }
