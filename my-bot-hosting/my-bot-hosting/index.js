const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');
const app = express();

// --- 1. جزء موقع الويب (اللي هيشوفه UptimeRobot) ---
app.get('/', (req, res) => {
  res.send(`
    <body style="background-color: #0e1118; color: #5865F2; text-align: center; font-family: sans-serif; padding-top: 50px;">
      <h1>🚀 Code World Hosting</h1>
      <p style="color: white;">البوت الخاص بك يعمل الآن بنجاح 24/7</p>
    </body>
  `);
});

app.listen(3000, () => console.log('✅ Web Server is ready!'));

// --- 2. جزء البوت (تجربة أمر واحد) ---
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

client.on('messageCreate', (message) => {
  if (message.content === '!ping') {
    message.reply('🏓 Pong! الاستضافة تعمل بنجاح وبسرعة صاروخية!');
  }
});

// ضع التوكن الخاص بك هنا
client.login('MTQ1MjgwOTc3MDY5OTU4NzcwNw.G69SuK.dIpg_aeT3udr9XcQngYZfzmXJfjKiEt2TfN1FY');