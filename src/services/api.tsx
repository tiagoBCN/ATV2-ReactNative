import axios from "axios";

export const getPokemon = async (url?: string) => {
  const endpoint = url || "https://pokeapi.co/api/v2/pokemon?limit=20";

  const listResponse = await axios.get(endpoint);

  const results = listResponse.data.results;
  const next = listResponse.data.next;

  const pokemons = await Promise.all(
    results.map(async (p: any) => {
      const res = await axios.get(p.url);
      const data = res.data;

      return {
        id: data.id,
        name: data.name,
        image: data.sprites.other["official-artwork"].front_default,
        types: data.types.map((t: any) => t.type.name),
        stats: data.stats.map((s: any) => ({
          name: s.stat.name,
          value: s.base_stat,
        })),
      };
    }),
  );

  return { pokemons, next };
};
