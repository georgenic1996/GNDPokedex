import axios from "axios";

export interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
}

export const getPokemon = async (offset: number): Promise<Pokemon[]> => {
  try {
    const url = `https://pokeapi.co/api/v2/pokemon?limit=12&offset=${offset}`;

    const response = await axios.get(url);

    const results = response.data.results;

    const formattedPokemon = await Promise.all(
      results.map(async (p: any) => {
        const detail = await axios.get(p.url);

        const id = Number(p.url.split("/")[6]);

        const types = detail.data.types.map((t: any) => t.type.name);

        return {
          id,
          name: p.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png
`,
          types,
        };
      }),
    );

    return formattedPokemon;
  } catch (error) {
    throw new Error("Error al cargar Pokémon: " + error);
  }
};

export const getPokemonById = async (id: string) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    throw new Error("Error al cargar Pokémon: " + error);
  }
};

export const getPokemonByName = async (name: string) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`;

  const response = await axios.get(url);
  return response.data;
};

export const getAllPokemonNames = async () => {
  const url = "https://pokeapi.co/api/v2/pokemon?limit=100000";

  const response = await axios.get(url);

  return response.data.results; // [{name,url}]
};
