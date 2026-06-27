export function PokemonCard({ pokemon }) {
  return (
    <article className="card">
      <img
        src={pokemon.image}
        alt={`Imagen de ${pokemon.name}`}
        width={180}
        height={180}
      />

      <h2 className="card__name">
        <span className="card__id">#{String(pokemon.id).padStart(3, "0")}</span>
        {pokemon.name}
      </h2>

      <ul className="types">
        {pokemon.types.map((type) => (
          <li key={type} className={`type type--${type}`}>
            {type}
          </li>
        ))}
      </ul>

      <p className="card__meta">
        {pokemon.height / 10} m · {pokemon.weight / 10} kg
      </p>
    </article>
  );
}