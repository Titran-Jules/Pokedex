import { Search, X } from "lucide-react";
import Pokeball from "../ui/Pokedex";

export function SearchBar({ value = "", onChange }) {
    return (
        <div className="relative flex items-center w-full">
            <Pokeball size={20} className="absolute left-3.5 group-hover:rotate-45 transition-transform duration-300" />
            <input
                type="text"
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                placeholder="search a pokemon..."
                className="w-full pl-10 pr-9 py-2 bg-surface hover:bg-surface-hover focus:bg-surface border border-border focus:border-brand/50 rounded-full text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all duration-200"
            />
            {value && (
                <button
                    type="button"
                    onClick={() => onChange?.('')}
                    className="absolute right-3 p-1 rounded-full text-text-muted hover:text-text-primary hover:bg-border/50 transition-colors"
                    aria-label="Effacer la recherche"
                >
                    <X className="w-3.5 h-3.5" />
                </button>
            )}
        </div>
    );
}