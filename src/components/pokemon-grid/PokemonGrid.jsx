import pokedex from "../../data/pokedex.json";
import PokemonCard from "./PokemonCard";

export default function PokemonGrid() {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-10 gap-4 p-6">
            {pokedex.map((p) => (
                <PokemonCard 
                    key={p.id} 
                    id={p.id} 
                    name={p.name} 
                    imageUrl={p.imageUrl} 
                    types={p.types} 
                />
            ))}
        </div>
    );
}