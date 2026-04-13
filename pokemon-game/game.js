const { getMove } = require("./api");

async function startGame(player, bot) {
  console.log("\n Battle Start!\n");

  while (player.hp > 0 && bot.hp > 0) {
    // player move
    const playerMoveName = player.moves[Math.floor(Math.random() * player.moves.length)];
    const playerMove = await getMove(playerMoveName);

    // bot move
    const botMoveName = bot.moves[Math.floor(Math.random() * bot.moves.length)];
    const botMove = await getMove(botMoveName);

    console.log(`\n${player.name} uses ${playerMove.name}`);
    attack(playerMove, bot);

    if (bot.hp <= 0) break;

    console.log(`${bot.name} uses ${botMove.name}`);
    attack(botMove, player);

    console.log(`HP → ${player.name}: ${player.hp} | ${bot.name}: ${bot.hp}`);
  }

  if (player.hp <= 0) {
    console.log(" You lost!");
  } else {
    console.log(" You win!");
  }
}
function attack(move, target) {
  if (move.pp <= 0 || move.pp < target.hp / 50) {
    console.log(" Attack not allowed (low PP)");
    return;
  }

  move.pp--;

  const hitChance = Math.random() * 100;

  if (hitChance > move.accuracy) {
    console.log(" Missed!");
    return;
  }

  const damage = move.power;
  target.hp -= damage;

  console.log(` ${damage} damage!`);
}
module.exports = { startGame };