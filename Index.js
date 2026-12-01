const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const app = express();

const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Bem-vindo ao PORTAL MZ! 🇲🇿\n\nUsa /help para ver os comandos.");
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id, "Comandos:\n/start - Início\n/help - Ajuda\n/sobre - Sobre o Portal");
});

bot.onText(/\/sobre/, (msg) => {
  bot.sendMessage(msg.chat.id, "PORTAL MZ - O teu portal de Moçambique 🇲🇿");
});

bot.on('message', (msg) => {
  if (!msg.text.startsWith('/')) {
    bot.sendMessage(msg.chat.id, "Recebi: " + msg.text + "\n\nUsa /help para ver comandos.");
  }
});

app.get('/', (req, res) => res.send('PORTAL MZ BOT ONLINE'));
app.listen(process.env.PORT || 3000, () => console.log('Bot online'));
