import { useState } from "react";
import { SearchBar } from "./SearchBar";
import { Moon, Sun } from "lucide-react";

export default function Header({ searchValue, onSearchChange }) {
    const [nightMode, setNightMode] = useState(false);

    function toggleTheme() {
        const nextMode = !nightMode;
        setNightMode(nextMode);
        
        if (nextMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }

    return (
        <header className="sticky top-0 z-50 bg-bg-elevated/80 backdrop-blur-md border-b border-border px-4 md:px-8 py-3 transition-colors duration-300">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-brand/10 border border-brand/20">
                        <img src="./logo_pokedex.png" alt="Pokédex Logo" className="w-6 h-6 object-contain" />
                    </div>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                            <h1 className="font-display font-bold text-xl md:text-2xl text-text-primary tracking-tight">
                                Pokédex
                            </h1>
                        </div>
                    </div>
                </div>

                <div className="flex-1 max-w-md mx-2">
                    <SearchBar value={searchValue} onChange={onSearchChange} />
                </div>

                <div className="flex items-center gap-4">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Changer de thème"
                        className="p-2.5 rounded-full border border-border bg-surface hover:bg-surface-hover text-text-secondary hover:text-text-primary transition-all duration-200 active:scale-95"
                    >
                        {nightMode ? (
                            <Sun className="w-4 h-4 text-amber-400" />
                        ) : (
                            <Moon className="w-4 h-4 text-text-secondary" />
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
}