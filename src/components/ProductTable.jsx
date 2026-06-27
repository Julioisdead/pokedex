import { useState, useEffect } from "react";

export function ProductTable() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then((data) => {
        const requests = data.results.map((p) =>
          fetch(p.url).then((r) => r.json())
        );
        Promise.all(requests).then((list) =>
          setPokemons(
            list.map((p) => ({
              id: p.id,
              name: p.name,
              types: p.types.map((t) => t.type.name).join(", "),
              height: p.height / 10 + " m",
              weight: p.weight / 10 + " kg",
            }))
          )
        );
      });
  }, []);

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Tipos</th>
          <th>Altura</th>
          <th>Peso</th>
        </tr>
      </thead>
      <tbody>
        {pokemons.map((p) => (
          <tr key={p.id}>
            <td>{String(p.id).padStart(3, "0")}</td>
            <td style={{ textTransform: "capitalize" }}>{p.name}</td>
            <td>{p.types}</td>
            <td>{p.height}</td>
            <td>{p.weight}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}