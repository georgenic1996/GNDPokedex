import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPokemonById } from "@/api/api";
import PokemonCardBase from "@/components/PokemonCardBase";

interface PokemonDetail {
  id: number;
  name: string;
  weight: number;
  height: number;
  sprites: {
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
  types: {
    type: {
      name: string;
    };
  }[];
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
}

const PokemonDetail2 = () => {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);

  useEffect(() => {
    const loadPokemon = async () => {
      if (!id) return;
      const data = await getPokemonById(id);
      setPokemon(data);
    };
    loadPokemon();
  }, [id]);

  if (!pokemon) {
    return <p className="p-6 text-white">Cargando Pokémon...</p>;
  }

  return (
    <div className="max-w-5xl mx-auto px-6 pt-8">
      <PokemonCardBase
        id={pokemon.id}
        name={pokemon.name}
        image={pokemon.sprites.other["official-artwork"].front_default}
        types={pokemon.types.map((t) => t.type.name)}
        size="md"
      />

      {/* 🔽 CONTENIDO DETALLE */}
      <div className="max-w-5xl mx-auto px-6 py-10 text-white">
        {/* Tipos */}
        <div className="flex gap-3 justify-center mb-8">
          {pokemon.types.map((t) => (
            <span
              key={t.type.name}
              className="px-4 py-1 rounded-full bg-white/10 capitalize"
            >
              {t.type.name}
            </span>
          ))}
        </div>

        {/* Peso / Altura */}
        <div className="grid grid-cols-2 gap-6 text-center mb-10">
          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-sm text-gray-400">Peso</p>
            <p className="text-2xl font-bold">{pokemon.weight}</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6">
            <p className="text-sm text-gray-400">Altura</p>
            <p className="text-2xl font-bold">{pokemon.height}</p>
          </div>
        </div>

        {/* Stats */}
        <h2 className="text-2xl font-bold mb-6">Stats</h2>

        <div className="space-y-4">
          {pokemon.stats.map((s) => (
            <div key={s.stat.name}>
              <div className="flex justify-between text-sm mb-1">
                <span className="capitalize">{s.stat.name}</span>
                <span>{s.base_stat}</span>
              </div>

              <div className="w-full bg-slate-700 rounded-full h-3">
                <div
                  className="bg-green-400 h-3 rounded-full"
                  style={{
                    width: `${(s.base_stat / 150) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Volver */}
        <div className="text-center mt-12">
          <Link to="/" className="text-green-400 hover:underline">
            ← Volver a la Pokédex
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetail2;
