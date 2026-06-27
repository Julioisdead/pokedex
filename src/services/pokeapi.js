const BASE_URL = "https://pokeapi.co/api/v2";

export async function getPokemon(nameOrId, { signal } = {}) {
  const query = String(nameOrId).trim().toLowerCase();

  const res = await fetch(`${BASE_URL}/pokemon/${query}`, { signal });

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error(`No encontramos ningún Pokémon llamado "${query}".`);
    }
    throw new Error(`Error al consultar la PokéAPI (${res.status}).`);
  }

  const data = await res.json();

  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other["official-artwork"].front_default ??
      data.sprites.front_default,
    types: data.types.map((t) => t.type.name),
    height: data.height,
    weight: data.weight,
  };
}