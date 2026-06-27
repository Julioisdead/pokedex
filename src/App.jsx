import { useState } from "react";
import { usePokemon } from "./hooks/usePokemon";
import { PokemonCard } from "./components/PokemonCard";
import "./App.css";

export default function App() {
  const [term, setTerm] = useState("");
  const [query, setQuery] = useState("pikachu");
  const { pokemon, status, error } = usePokemon(query);

  function handleSubmit(event) {
    event.preventDefault();
    setQuery(term.trim());
  }

  return (
    <main className="app">
      <h1>Pokédex</h1>

      <form className="search" onSubmit={handleSubmit}>
        <input
          type="text"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Busca un Pokémon (ej: charizard)"
          aria-label="Nombre del Pokémon"
        />
        <button type="submit">Buscar</button>
      </form>

      {status === "loading" && <p className="state">Cargando…</p>}
      {status === "error" && <p className="state state--error">{error}</p>}
      {status === "success" && pokemon && <PokemonCard pokemon={pokemon} />}
    </main>
  );
}