import { SearchBar } from "./SearchBar";
import { Moon, Sun } from "lucide-react";

export default function Header() {
    return (
        <>
            <header className="flex items-center justify-between py-4 px-8 sticky top-0">
                <div className="flex items-center">
                    <img src="./logo_pokedex.png" alt="Pokedex Logo" className="w-10"/>
                    <h1 className="text-2xl font-bold ml-2">Pokédex</h1>
                </div>
                <div>
                    <SearchBar/>
                </div>
                <div>
                    <button className="border-2 rounded-full p-1"><Moon/></button>
                </div>
            </header>
        </>
    )
}