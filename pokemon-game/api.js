const fetch = require("node-fetch");

// get pokemon data
async function getPokemon(name) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  const data = await res.json();

  return {
    name: data.name,
    hp: 300,
    moves: data.moves.slice(0, 5).map(m => m.move.name)
  };
}

// get move details
async function getMove(moveName) {
  const res = await fetch(`https://pokeapi.co/api/v2/move/${moveName}`);
  const data = await res.json();

  return {
    name: data.name,
    power: data.power || 50,
    accuracy: data.accuracy || 100,
    pp: data.pp || 10
  };
}

module.exports = { getPokemon, getMove };