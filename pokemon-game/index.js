const inquirer = require("inquirer");
const { getPokemon } = require("./api");
const { startGame } = require("./game");

async function main() {
  const answer = await inquirer.prompt([
    {
      type: "input",
      name: "pokemon",
      message: "Choose your Pokemon:"
    }
  ]);

  const player = await getPokemon(answer.pokemon);

  const randomList = ["pikachu", "charizard", "bulbasaur", "squirtle"];
  const botName = randomList[Math.floor(Math.random() * randomList.length)];
  const bot = await getPokemon(botName);

  console.log(`You chose: ${player.name}`);
  console.log(`Bot chose: ${bot.name}`);

  await startGame(player, bot); 
  
}

main();