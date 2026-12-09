// fetch("https://pokeapi.co/api/v2/pokemon/pikachu");

const { head } = require("../../server");

async function fetchPokemon() {
  try {
    const pokemonName = document
      .getElementById("pokemonName")
      .value.toLowerCase();
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
    );
    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }
    const data = await response.json();
    console.log(data);

    const pokemonSprite = data.sprites.front_default;
    const imgElement = document.getElementById("pokemonSprite");

    imgElement.src = pokemonSprite;
    imgElement.style.display = "block";

    const pokeName = data.name;
    const headingOneElement = document.getElementById("pokeName");

    headingOneElement.innerHTML = `${data.name}`;
    headingOneElement.style.display = "block";
  } catch (error) {
    console.log("error", error);
  }
}

fetchPokemon();
