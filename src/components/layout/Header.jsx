import { useState } from "react";
import { SearchBar } from "./SearchBar";
import { Moon, Sun } from "lucide-react";

export default function Header() {
    const [nightMode, setNightMode] = useState(false);

    function toggleTheme() {
        const body = document.body;
        body.classList.toggle("dark");
        const button = document.querySelector("button");
        if (body.classList.contains("dark")) {
            button?.classList.add("text-gray-500");
            setNightMode(true);
        } else {
            button?.classList.remove("text-gray-500");
            setNightMode(false);
        }
    }

    return (
        <>
            <header className="flex items-center justify-between py-4 px-8 sticky top-0">
                <div className="flex items-center">
                    <img src="./logo_pokedex.png" alt="Pokedex Logo" className="w-9"/>
                    <h1 className="text-2xl font-bold ml-2">Pokedex</h1>
                </div>
                <div>
                    <SearchBar/>
                </div>
                <div>
                    <button onClick={() => toggleTheme()} className="border rounded-full p-1 **:text-gray-500">{nightMode ? <Sun/> : <Moon/>}</button>
                </div>
            </header>
        </>
    )
}