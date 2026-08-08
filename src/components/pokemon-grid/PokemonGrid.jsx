import PokemonCard from "./PokemonCard";

export default function PokemonGrid({ pokemonList, selectedId, onSelectPokemon }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 p-2">
            {pokemonList.map((pokemon, index) => (
                <PokemonCard 
                    key={pokemon.id} 
                    id={pokemon.id} 
                    name={pokemon.name} 
                    imageUrl={pokemon.imageUrl} 
                    types={pokemon.types} 
                    isSelected={selectedId === pokemon.id}
                    onClick={() => onSelectPokemon(pokemon)}
                    index={index}
                />
            ))}
        </div>
    );
}