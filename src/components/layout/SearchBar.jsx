import TypeIcon from "../ui/TypeIcon";
import { CirclePercent } from "lucide-react";
export function SearchBar() {
    return (
        <>
            <div className="flex gap-3 border-2 rounded-[5px] p-1">
                <CirclePercent/>
                <input type="text" placeholder="Rechercher un Pokémon..." className="focus:outline-0"/>
            </div>
        </>
    )
}