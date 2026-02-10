import { getAllPokemonNames } from "@/api/api";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const [search, setSearch] = useState("");
  const [allPokemon, setAllPokemon] = useState<any[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  const navigate = useNavigate();

  useEffect(() => {
    const loadAll = async () => {
      const data = await getAllPokemonNames();
      setAllPokemon(data);
    };

    loadAll();
  }, []);

  const suggestions = allPokemon.filter((p) =>
    p.name.includes(search.toLowerCase()),
  );

  return (
    <div className="relative max-w-md mx-auto mb-6 ">
      <input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setActiveIndex(-1); // reset al escribir
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            setActiveIndex((prev) =>
              prev < suggestions.length - 1 ? prev + 1 : prev,
            );
          }

          if (e.key === "ArrowUp") {
            setActiveIndex((prev) => (prev > 0 ? prev - 1 : -1));
          }

          if (e.key === "Enter" && activeIndex >= 0) {
            navigate(`/pokemon/${suggestions[activeIndex].name}`);
            setSearch("");
            setActiveIndex(-1);
          }
        }}
        placeholder="Buscar Pokémon"
        className="w-full
    px-6 py-4
    rounded-full
    bg-white
    text-gray-900
    placeholder:text-gray-400
    border border-gray-200
    shadow-md
    focus:outline-none
    focus:ring-2 focus:ring-blue-400
    transition text-center"
      />

      {search && suggestions.length > 0 && (
        <div className="absolute w-full bg-white border rounded shadow mt-1 z-50">
          {suggestions.slice(0, 8).map((p, index) => (
            <p
              key={p.name}
              className={`p-2 cursor-pointer capitalize
                ${index === activeIndex ? "bg-gray-200" : "hover:bg-gray-100"}
              `}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => navigate(`/pokemon/${p.name}`)}
            >
              {p.name}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
