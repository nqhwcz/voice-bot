require("dotenv").config();
client.login(process.env.TOKEN);

const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`${client.user.tag} đã online!`);
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  if (message.content === "!ping") {
    message.reply("🏓 Pong!");
  }

  if (message.content === "!hello") {
    message.reply(`Xin chào ${message.author}!`);
  }

  if (message.content === "!server") {
    message.reply(`Tên server: ${message.guild.name}\nThành viên: ${message.guild.memberCount}`);
  }
});

client.login(process.env.TOKEN);