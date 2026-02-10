import PokemonList from "@/api/PokemonList";

const Home = () => {
  return (
    <>
      <div className="flex justify-center">
        <img src="pokemon.png" alt="Pokemon" />
      </div>
      <PokemonList />
    </>
  );
};

export default Home;
