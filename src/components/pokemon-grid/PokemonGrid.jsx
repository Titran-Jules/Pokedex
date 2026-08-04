import pokedex from "../../data/pokedex.json";
import PokemonCard from "./PokemonCard";

export default function PokemonGrid() {
    return (
        <>
            <div>
                {
                    pokedex.map(p => {
                        <PokemonCard id={p.id} name={p.name} imageUrl={p.imageUrl} types={p.types}/>
                    })
                }
            </div>
        </>
    )
}