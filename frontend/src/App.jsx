import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [pokemon, setPokemon] = useState(null);

  const [respuesta, setRespuesta] =
    useState("");

  const [resultado, setResultado] =
    useState("");

  const [mostrarPokemon,
    setMostrarPokemon] =
    useState(false);

  const cargarPokemon = async () => {

    const response =
      await fetch("/api/pokemon");

    const data =
      await response.json();

    setPokemon(data);

    setRespuesta("");
    setResultado("");
    setMostrarPokemon(false);
  };

  useEffect(() => {
    cargarPokemon();
  }, []);

  const verificarPokemon = () => {

    if (
      respuesta
        .toLowerCase()
        .trim() ===
      pokemon.name.toLowerCase()
    ) {

      setResultado(
        `✅ ¡Correcto! Es ${pokemon.name}`
      );

    } else {

      setResultado(
        `❌ Incorrecto. Era ${pokemon.name}`
      );
    }

    setMostrarPokemon(true);
  };

  if (!pokemon)
    return <h2>Cargando...</h2>;

  return (
    <div className="container">

      <h1>
        🎮 Adivina el Pokémon
      </h1>

      <div className="card">

        <p>
          <strong>ID:</strong>
          {" "}
          {pokemon.id}
        </p>

        <p>
          <strong>Tipo:</strong>
          {" "}
          {pokemon.types.join(", ")}
        </p>

        <p>
          <strong>Color:</strong>
          {" "}
          {pokemon.color}
        </p>

        <p>
          <strong>Altura:</strong>
          {" "}
          {pokemon.height}
        </p>

        <p>
          <strong>Peso:</strong>
          {" "}
          {pokemon.weight}
        </p>

        <p>
          <strong>Ataques:</strong>
          {" "}
          {pokemon.moves.join(", ")}
        </p>

      </div>

      <input
        type="text"
        placeholder="Escribe el nombre"
        value={respuesta}
        onChange={(e) =>
          setRespuesta(
            e.target.value
          )
        }
      />

      <br />

      <button
        onClick={verificarPokemon}
      >
        Verificar
      </button>

      {resultado && (
        <>
          <h2>{resultado}</h2>

          {mostrarPokemon && (
            <img
              src={pokemon.image}
              alt={pokemon.name}
              width="250"
            />
          )}
        </>
      )}

      <br />

      <button
        onClick={cargarPokemon}
      >
        Nuevo Pokémon
      </button>

    </div>
  );
}

export default App;