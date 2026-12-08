const { error } = require("three");

fetch("https://pokeapi.co/api/v2/pokemon/pikachu");

async function fetchPokemon() {
  try {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
    if (!response.ok) {
      throw new error("Could not fetch resource");
    }
    const data = await response.json();
  } catch (error) {
    console.log("error", error);
  }
}
