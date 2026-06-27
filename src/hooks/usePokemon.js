import { useEffect, useState } from "react";
import { getPokemon } from "../services/pokeapi";

export function usePokemon(query) {
  const [pokemon, setPokemon] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setStatus("idle");
      setPokemon(null);
      return;
    }

    const controller = new AbortController();
    setStatus("loading");
    setError(null);

    getPokemon(query, { signal: controller.signal })
      .then((data) => {
        setPokemon(data);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message);
        setStatus("error");
      });

    return () => controller.abort();
  }, [query]);

  return { pokemon, status, error };
}