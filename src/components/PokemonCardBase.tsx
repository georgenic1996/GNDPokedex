export interface PokemonCardBaseProps {
  id: number;
  name: string;
  image: string;
  types: string[];
  size?: "sm" | "md" | "lg";
}

const typeColors: Record<string, string> = {
  grass: "bg-green-500",
  fire: "bg-red-500",
  water: "bg-blue-500",
  bug: "bg-lime-500",
  normal: "bg-gray-500",
  poison: "bg-purple-500",
  electric: "bg-yellow-400",
  ground: "bg-yellow-700",
  fairy: "bg-pink-400",
  fighting: "bg-orange-700",
  psychic: "bg-pink-600",
  rock: "bg-stone-500",
  ghost: "bg-indigo-700",
  ice: "bg-cyan-300",
  dragon: "bg-indigo-500",
  dark: "bg-neutral-800",
  steel: "bg-slate-400",
  flying: "bg-sky-400",
};

const sizes = {
  sm: {
    img: "w-40 h-40",
    title: "text-2xl",
    padding: "p-4",
    ball: "w-64 h-64",
    container: "h-44",
  },
  md: {
    img: "w-48 h-48",
    title: "text-3xl",
    padding: "p-6",
    ball: "w-72 h-72",
    container: "h-52",
  },
  lg: {
    img: "w-56 h-56",
    title: "text-3xl",
    padding: "p-6",
    ball: "w-80 h-80",
    container: "h-52",
  },
};

const PokemonCardBase = ({
  id,
  name,
  image,
  types,
  size = "sm",
}: PokemonCardBaseProps) => {
  const mainType = types[0];
  const currentSize = sizes[size];

  return (
    <div
      className={`
        relative rounded-3xl text-white overflow-hidden
        ${typeColors[mainType] || "bg-gray-500"}
        ${currentSize.padding}
      `}
    >
      {/* Número */}
      <p className="absolute top-4 right-4 font-bold opacity-90 z-10">
        #{String(id).padStart(4, "0")}
      </p>

      {/* Pokebola */}
      <div className="absolute inset-0 flex justify-center items-center opacity-20">
        <div
          className={`${currentSize.ball} rounded-full border-[25px] border-white`}
        />
      </div>

      {/* Imagen */}
      <div
        className={`relative flex justify-center items-center z-10 ${currentSize.container}`}
      >
        <img
          src={image}
          alt={name}
          className={`${currentSize.img} object-contain drop-shadow-2xl`}
        />
      </div>

      {/* Nombre */}
      <h2
        className={`${currentSize.title} font-bold text-center capitalize z-10 relative`}
      >
        {name}
      </h2>

      {/* Tipos */}
      <div className="flex justify-center gap-2 mt-4 z-10 relative">
        {types.map((t) => (
          <span
            key={t}
            className="px-4 py-1 rounded-full bg-white/30 text-sm capitalize"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PokemonCardBase;
