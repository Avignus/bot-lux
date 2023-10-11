require("dotenv").config();

const Client = require("./src/Client");
const client = new Client();

client.initializeLoaders().login();

const { JsonDatabase } = require("wio.db");

const db = new JsonDatabase({
databasePath:"./src/db/bancoWio.json"
});

client.db = db

process
  .on("uncaughtException", (err) => console.log(err))

  .on("unhandledRejection", (err) => console.log(err));
