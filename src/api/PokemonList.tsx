import { useEffect, useState, useRef } from "react";

import SearchBar from "../components/SearchBar";
import PokemonCard from "@/components/PokemonCard";
import { getPokemon } from "./api";

interface Pokemon {
  types: string[];
  id: number;
  name: string;
  image: string;
}

const PokemonList = () => {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔑 Fuente de verdad del offset
  const offsetRef = useRef(0);

  // 🔒 Bloqueo de fetch
  const isFetching = useRef(false);

  // 🔒 Evita doble carga inicial (StrictMode)
  const initialLoadDone = useRef(false);

  const loadMorePokemon = async () => {
    if (isFetching.current) return;

    isFetching.current = true;
    setLoading(true);

    const currentOffset = offsetRef.current;
    console.log("Offset usado:", currentOffset);

    try {
      const data = await getPokemon(currentOffset);

      setPokemon((prev) => [...prev, ...data]);

      // ✅ incrementa INMEDIATAMENTE
      offsetRef.current += 12;
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      isFetching.current = false;
    }
  };

  // 🔹 Carga inicial (una sola vez)
  useEffect(() => {
    if (initialLoadDone.current) return;
    initialLoadDone.current = true;

    loadMorePokemon();
  }, []);

  // 🔹 Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 300
      ) {
        loadMorePokemon();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <SearchBar />

      <div className="grid grid-cols-4 gap-6">
        {pokemon.map((p) => (
          <PokemonCard key={p.id} {...p} />
        ))}
      </div>

      {loading && (
        <p className="text-center text-white mt-6">Cargando más Pokémon...</p>
      )}
    </div>
  );
};

export default PokemonList;

{
  /* 
      <div className="grid grid-cols-3 gap-6">
        {pokemon.map((pokemon) => (
          <div
            className="border rounded-xl p-4 flex flex-col items-center shadow"
            key={pokemon.id}
          >
            <Link to={`/pokemon/${pokemon.id}`}>
              <img
                src={pokemon.image}
                alt={pokemon.name}
                className="w-20 h-20"
              />
              <p className="mt-2 capitalize font-medium">{pokemon.name}</p>
            </Link>
          </div>
        ))}
      </div> */
}
