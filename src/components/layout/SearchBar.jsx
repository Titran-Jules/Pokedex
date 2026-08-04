import { CirclePercent } from "lucide-react";
export function SearchBar() {
    return (
        <>
            <div className="flex gap-3 border border-gray-300 rounded-[12px] p-1">
                <CirclePercent className="text-gray-400"/>
                <input type="text" placeholder="Rechercher un Pokémon..." className="focus:outline-0 text-[15px]"/>
            </div>
        </>
    )
}