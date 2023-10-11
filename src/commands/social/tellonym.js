const { Command } = require("../..");
const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = class EvalCommand extends Command {
  constructor(client) {
    super(
      {
        name: "tellonym",
        aliases: ["tll"],
        category: "social",

        hidden: true,
        description: "Teste comandos e códigos!",
        usage: "eval <código>",

        utils: { devNeed: true },

        options: [
          {
            type: 3,
            name: "mensagem",
            description: "Envie o recado.",
            required: true,
          },
          {
            type: 6,
            name: "membro",
            description: "Membro marcado.",
            required: false,
          },
        ],
      },
      client
    );
  }

  async run(interaction, args) {
    const db = this.client.db;

    if (!interaction.member.permissions.has("Administrator") || !interaction.member.roles.some(role => db === role.id)) return;
    if (!interaction.guild.channels.cache.get(db)) return interaction.reply({ content: 'O canal de verificação não foi configurado!', ephemeral: true });

    const user = interaction.options.getUser('membro');
    const content = interaction.options.getString('mensagem');

    await interaction.guild.channels.get(db)
  }
};
