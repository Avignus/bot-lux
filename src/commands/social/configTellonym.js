const { Command } = require("../..");
const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require("discord.js");

module.exports = class EvalCommand extends Command {
  constructor(client) {
    super(
      {
        name: "configtellonym",
        aliases: ["configt"],
        category: "social",

        hidden: true,
        description: "configurar a função tellonym",
        usage: "configTellonym",

        utils: { devNeed: true },

      },
      client
    );
  }

  async run({ message }, args) {
    if (!this.client.developers.includes(message.author.id)) return;

    if (!message.member.permissions.has("") || !message.member.roles.some(role => db === role.id)) return;
    

    let row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId('desligar-ligar').setLabel('Canal de publicação').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('roleStaff').setLabel('Canal de publicação').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId('chatpublicação').setLabel('Canal de publicação').setStyle(ButtonStyle.Primary),
    )

    let Embed = new EmbedBuilder()
      .setAuthor({ name: message.guild.name, iconURL: message.guild.icon({ dynamic: true })})
      .setColor('Random')
      .setDescription(`- **Configurações tellonym**\n\n` + `> 1 desligar-ligar\n` + `> 2 cargo de staff\n` + `> 3 canal de publicação\n`)
      .setThumbnail(message.author.displayAvatarURL({ dynamic: true }))

    
  }
};