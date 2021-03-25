const Discord = require('discord.js') // discord.js modülü tanımlıyoruz.
const client = new Discord.Client() // client tanımalamsı
const hedef = require('./hedef.json');
const { readdirSync } = require('fs'); // tanımlamalar
const { Client, MessageEmbed } = require('discord.js');
const işaret = require('./işaret.json');

const { join } = require('path'); // tanımlamalar

client.commands= new Discord.Collection(); // komutları alıyoruz

const prefix = "?"

const commandFiles = readdirSync(join(__dirname, "komutlar")).filter(file => file.endsWith(".js")); // Belli bir klasörden belli .js uzantılı dosyaları buluyor.

for (const file of commandFiles) {
    const command = require(join(__dirname, "komutlar", `${file}`));
    client.commands.set(command.kod, command); // Komutları Ayarlıyoruz.
}

client.on("error", console.error);

client.on('ready', () => {
    client.user.setActivity('Kaydeş dediklerimiz kayyeş omuş')
    console.log('Botumuz Aktif')
});


client.on("message", async message => {

    if(message.author.bot) return;

    if(message.content.startsWith(prefix)) {
        const args = message.content.slice(prefix.length).trim().split(/ +/);

        const command = args.shift().toLowerCase();

        if(!client.commands.has(command)) return message.channel.send(`Komut dosyamda **${command}** adlı bir komut bulamadım.`);


        try {
            client.commands.get(command).run(client, message, args);

        } catch (error){
            console.error(error);
        }
    }
})

client.on('guildCreate', async guild => {
  const embed1 = new Discord.MessageEmbed()
  .setTitle('Sunucunuza Eklediğiniz için Teşekkürler.')
  .setDescription('Sunucu Adı:`' + guild.name + '`')
  const embed2 = new Discord.MessageEmbed()
  .setTitle('Yeni Sunucu')
  .setDescription('Sunucu Adı: ' + guild.name)
  .addField('Kişi Sayısı:', guild.memberCount)
  .addField('Sunucu Sahibi:', guild.owner)
  .setThumbnail(guild.iconURL)
  guild.owner.send(embed1)
  const channel = client.channels.cache.find(ch => ch.id === '823242805497430026')
  channel.send(embed2)
})

client.on('guildDelete', async guild => {
  const embed1 = new Discord.MessageEmbed()
  .setTitle('Sunucunuzdan Çıkardığınız için üzgünüz.')
  .setDescription('Sunucu Adı:`' + guild.name + '`')
  const embed2 = new Discord.MessageEmbed()
  .setTitle('Bir Sunucudan Çıktım')
  .setDescription('Sunucu Adı: ' + guild.name)
  .addField('Kişi Sayısı:', guild.memberCount)
  .addField('Sunucu Sahibi:', guild.owner)
  .setThumbnail(guild.iconURL)
  guild.owner.send(embed1)
  const channel = client.channels.cache.find(ch => ch.id === '823242805497430026')
  channel.send(embed2)
})

client.on("guildMemberAdd", member => {
  try {
  let role = member.guild.roles.cache.find(role => role.name === 'Üye')
  member.roles.add(role);
} catch(e) {
  console.log(e)
}
});

client.on("message", message => {
  if (message.content.startsWith('rolver')) {
    if (!message.member.hasPermission('ADMINISTRATOR')) return message.channel.send('Bunu yapamazsın')
    let role = message.mentions.roles.first();
    let member = message.mentions.members.first();
    member.roles.add(role)
    message.reply('Rol verildi');
  }
});

client.on("message", message => {
  if (message.content.startsWith('rolal')) {
    if (!message.member.hasPermission('ADMINISTRATOR')) return message.channel.send('Bunu yapmaya yetkin yok!')
    let role = message.mentions.roles.first();
    let member = message.mentions.members.first();
    member.roles.remove(role)
    message.reply('Rol alındı');
  }
});

client.on('guildMemberAdd', member => {
  const girişçıkış = member.guild.channels.cache.find(channel => channel.name === 'sayaç');
  girişçıkış.send(`${member} Sunucumuza katıldı. Üye sayımız ${member.guild.memberCount}, Üye hedefimiz ${hedef.hedef}`);
});

client.on('message', message =>{
  if (message.content.startsWith('oylama')) {
    const args = message.content.split(' ').slice(1)
    const botmesajı = args.join(" ")
    if (!message.member.hasPermission('ADMINISTRATOR')) return message.reply('Oylama yapmak için Yönetici rolüne sahip olmalısın.');
    if (!botmesajı) return message.reply('Oylamanın ne olacağını yazmadınız.');
    message.delete(message.author)
    const embed = new MessageEmbed()
      .setTitle('Oylama')
      .setDescription(botmesajı)
      .setFooter('Martı Botu')
      message.channel.send({ embed: embed }).then ( embedMessage => {
        embedMessage.react("✔️")
        embedMessage.react("❌");
     })
   }
 })

client.on('message', message => {
  if (message.content.startsWith('duyur')) {
    const kanal = message.mentions.channels.first();
    const args = message.content.split(' ').slice(2)
    const botmesajı = args.join(" ")
    if (!message.member.hasPermission('ADMINISTRATOR')) return message.reply('**Bot çalışıyormu**');
    if (!botmesajı) return message.reply('Duyurunun ne olacağını yazmadınız.');
    if (!kanal) return message.reply('Kanalı Tanımlamadınız.');
    message.delete(message.author)
    kanal.send(botmesajı);
  }
})

client.on('guildMemberRemove', member => {
  const girişçıkış = member.guild.channels.cache.find(channel => channel.name === 'sayaç');
  girişçıkış.send(`${member} Sunucumuzdan ayrıldı. Üye sayımız ${member.guild.memberCount}, Üye hedef ${hedef.hedef}`);
});

client.on('guildMemberAdd', member => {
  const girişçıkış = member.setNickname(`🕊 ${member.user.username}`);
});

client.on('guildMemberAdd', member => {
  const girişçıkış = member.guild.channels.cache.find(channel => channel.name === 'gelen-giden');
  girişçıkış.send(`Aramıza hoşgeldin, ${member}`);
  member.send(`${member} Sunucumuza hoşgeldin.Burada boş yapıp eğlenebilirsin`);
});

client.on('guildMemberRemove', member => {
  const girişçıkış = member.guild.channels.cache.find(channel => channel.name === 'gelen-giden');
  girişçıkış.send(`${member} Sunucumuzdan ayrıldı`);
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'sa') {
    msg.reply('As hg efenim.');
  }
});

client.on('message', message => {
  if (message.content.toLowerCase() === 'ege vs arda') {
    var Maç1 = [
      'Arda',
      'Ege'
    ];
    var Maç2 = [
      'Ege',
      'Arda'
    ];
    var maç1galip = Math.floor(Math.random()*Maç1.length);
    var maç2galip = Math.floor(Math.random()*Maç2.length);
    const embed = new MessageEmbed()
    .setTitle('Şampiyonlar Ligi')
    .addField('1. Maç Sonucu ', `${Maç1[maç1galip]}`)
    .addField('2. Maç Sonucu ', `${Maç2[maç2galip]}`);
    message.channel.send(embed);
  }
})

client.on('message', message => {
  if (message.content.toLowerCase() === 'arda vs ege') {
    var Maç1 = [
      'Ege',
      'Arda'
    ];
    var Maç2 = [
      'Arda',
      'Ege'
    ];
    var maç1galip = Math.floor(Math.random()*Maç1.length);
    var maç2galip = Math.floor(Math.random()*Maç2.length);
    const embed = new MessageEmbed()
    .setTitle('Şampiyonlar Ligi')
    .addField('1. Maç Sonucu ', `${Maç1[maç1galip]}`)
    .addField('2. Maç Sonucu ', `${Maç2[maç2galip]}`);
    message.channel.send(embed);
  }
})

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'selam') {
    msg.reply('Selam Merhaba');
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'martı') {
    msg.channel.send(':dove:');
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === '<@816630396870852639>') {
    msg.channel.send('https://media.discordapp.net/attachments/814125104099360795/818925212615573554/images_37.jpeg');
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'melih') {
    msg.channel.send(':dove:');
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'melih bağ') {
    const kanal = new MessageEmbed()

    .setTitle('Melih Bağ')
    .addField('Bağlantılar', '[Youtube Kanalım](https://www.youtube.com/channel/UCqZb2OvUrQob4hgl2qGzQag/featured)\n[Discord Sunucum](https://discord.gg/fMVgNNF5mY)')
    .setDescription('Kanalına abone olun')
    .setAuthor('Martıların efendisi')
    .setColor("RED")
    .setThumbnail('https://cdn.discordapp.com/attachments/796654677843902474/816341160087388189/PicsArt_03-02-07.07.42.jpg')
    .addField(':dove: Yorum yazın!', 'Videoyu beğenerek martı spora destek olabilirsiniz.');
    msg.channel.send(kanal);
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === prefix + 'bruh') {
    msg.channel.send('https://tenor.com/view/kermit-kermit-the-frog-bruh-smiling-drive-gif-15005835');
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'ananı sikim') {
    msg.delete()
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'ananı sikiyim') {
    msg.delete()
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'ananı skm') {
    msg.delete()
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'am') {
    msg.delete()
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'amcık') {
    msg.delete()
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'ana skrt') {
    msg.delete()
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'oç') {
    msg.delete()
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'oc') {
    msg.delete()
  }
});

client.on('message', msg => {
  if (msg.content.toLowerCase() === 'çok komik') {
    msg.react('😂')
    msg.reply('Bence de komik');
  }
});

client.login('NzczNTY5NTgzMTEzNjk5MzQ4.X6LI0A.aqX8-83wf1g5d928uy2fFKcdSAE')
