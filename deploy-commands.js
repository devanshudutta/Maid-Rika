import { REST, Routes, SlashCommandBuilder } from "discord.js";
import dotenv from "dotenv";
dotenv.config();

const commands = [
    new SlashCommandBuilder().
        setName("order").setDescription("Give an order to Rika").addStringOption(option => 
            option.setName("prompt").setDescription("The order you want to give").setRequired(true)
        )
         .setContexts([0, 1, 2])
         .setIntegrationTypes([0, 1]) 
         ,
          new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Dummy command for DM testing")
    .setContexts([0, 1])          // GUILD + BOT_DM
    .setIntegrationTypes([0, 1])  // GUILD_INSTALL + USER_INSTALL
].map(command => command.toJSON());


const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);
(async () => {
  await rest.put(
    Routes.applicationCommands(process.env.CLIENT_ID),
    { body: commands }
  );
  console.log("✅ Slash command registered (miracle)");
})();