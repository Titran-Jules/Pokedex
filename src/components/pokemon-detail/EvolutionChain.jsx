import { ChevronRight } from "lucide-react";

export default function EvolutionChain({ evolutionChain = [], allPokemon = [], onSelectPokemon }) {
  if (!evolutionChain || evolutionChain.length === 0) return null;

  const resolvedEvolutions = evolutionChain
    .map((item) => {
      const foundPokemon = allPokemon.find((p) => p.id === item.pokemonId);
      if (!foundPokemon) return null;
      return {
        ...foundPokemon,
        levelRequired: item.levelRequired,
      };
    })
    .filter(Boolean);

  if (resolvedEvolutions.length === 0) return null;

  return (
    <div className="w-full mt-6">
      <span className="font-pixel text-[9px] text-text-muted tracking-wider uppercase block mb-3">
        EVOLUTIONS
      </span>

      <div className="flex items-center justify-between gap-2 bg-surface p-3 rounded-(--radius-sm) border border-border overflow-x-auto">
        {resolvedEvolutions.map((evo, index) => (
          <div key={evo.id} className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectPokemon?.(evo.id)}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-12 h-12 p-1 bg-bg-elevated rounded-full border border-border group-hover:border-brand transition-colors flex items-center justify-center">
                <img src={evo.imageUrl} alt={evo.name} className="max-w-full max-h-full object-contain" />
              </div>
              
              <span className="text-[10px] font-display font-semibold text-text-primary capitalize mt-1 group-hover:text-brand">
                {evo.name}
              </span>

              {evo.levelRequired && (
                <span className="text-[8px] text-text-muted">
                  Niv. {evo.levelRequired}
                </span>
              )}
            </button>

            {index < resolvedEvolutions.length - 1 && (
              <ChevronRight className="w-4 h-4 text-text-muted shrink-0" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}