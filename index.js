import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from "@google/generative-ai";
dotenv.config();

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

client.once('clientReady', () => {

    console.log(' Rika is online!');
    console.log(process.env.GEMINI_API_KEY);

});

client.on('interactionCreate', async interaction => {

    if (!interaction.isChatInputCommand()) return;
    if (interaction.commandName !== 'order') return;

     if (interaction.commandName === "ping") {
    await interaction.reply("🏓 pong");
    return;
  }

    await interaction.deferReply();

    const prompt = interaction.options.getString('prompt');

    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
            tools: [{ google_search: {} }], // 🌐 INTERNET ENABLED
        });

        const result = await model.generateContent(prompt);

        const textResponse = result.response.text();
        const chunks = splitMessage(textResponse);

await interaction.editReply(chunks[0]);

for (let i = 1; i < chunks.length; i++) {
  await interaction.followUp(chunks[i]);
}

    } catch (error) {
        console.error("Error generating content:", error);
        await interaction.editReply("Rika encountered an anomaly.");


    }

})

function splitMessage(text, maxLength = 2000) {
  const chunks = [];
  let start = 0;

  while (start < text.length) {
    chunks.push(text.slice(start, start + maxLength));
    start += maxLength;
  }

  return chunks;
}


client.login(process.env.DISCORD_TOKEN);
