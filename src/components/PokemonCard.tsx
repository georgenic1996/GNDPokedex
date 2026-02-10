import { Link } from "react-router-dom";
import PokemonCardBase from "./PokemonCardBase";
interface PokemonCardProps {
  id: number;
  name: string;
  image: string;
  types: string[];
}

const PokemonCard = (props: PokemonCardProps) => {
  return (
    <Link
      to={`/pokemon/${props.id}`}
      className="block hover:scale-105 transition"
    >
      <PokemonCardBase {...props} />
    </Link>
  );
};

export default PokemonCard;
