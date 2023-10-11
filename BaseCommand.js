const { Command } = require("../..");

module.exports = class Command extends Command {
  constructor(client) {
    super(
      {
        name: "",
        aliases: [""],
        category: "",

        description: "",
        usage: "",

        UserPermissions: [""],
        Permissions: [""],

        utils: { devNeed: false },
        hidden: false,
      },
      client
    );
  }

  async run({ message }, args) {}
};
