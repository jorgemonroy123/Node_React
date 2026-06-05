const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

const MAX_POKEMON = 1025;

app.get("/api/pokemon", async (req, res) => {
  try {

    const randomId =
      Math.floor(Math.random() * MAX_POKEMON) + 1;

    const pokemonResponse =
      await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${randomId}`
      );

    const speciesResponse =
      await axios.get(
        `https://pokeapi.co/api/v2/pokemon-species/${randomId}`
      );

    const pokemon = pokemonResponse.data;
    const species = speciesResponse.data;

    res.json({
      id: pokemon.id,
      name: pokemon.name,

      types: pokemon.types.map(
        (t) => t.type.name
      ),

      height: pokemon.height,
      weight: pokemon.weight,

      color: species.color.name,

      moves: pokemon.moves
        .slice(0, 5)
        .map((m) => m.move.name),

      image:
        pokemon.sprites.other.dream_world
          .front_default ||
        pokemon.sprites.front_default,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Error obteniendo Pokémon",
    });
  }
});

app.listen(3000, () => {
  console.log(
    "Servidor ejecutándose en puerto 3000"
  );
});