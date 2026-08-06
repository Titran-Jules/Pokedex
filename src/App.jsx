import pokedexData from "./data/pokedex.json";

import { useTheme } from "./hooks/useTheme";
import { usePokemonList } from "./hooks/usePokemonList";
import { useSelectedPokemon } from "./hooks/useSelectedPokemon";

import Header from "./components/layout/Header";
import TypeFilterBar from "./components/layout/TypeFilterBar";

import PokemonGrid from "./components/pokemon-grid/PokemonGrid";
import DetailPanel from "./components/pokemon-detail/DetailPanel";

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  const {
    pokemonList,
    searchQuery,
    setSearchQuery,
    selectedTypes,
    toggleType,
    resetTypes,
    filteredCount,
    totalCount,
  } = usePokemonList({
    initialList: pokedexData,
  });

  const {
    selectedPokemon,
    selectPokemon,
    goToPrev,
    goToNext,
    hasPrev,
    hasNext,
  } = useSelectedPokemon(pokemonList);

  return (
    <div className="min-h-screen bg-bg text-text-primary flex flex-col font-sans transition-colors duration-300">
      <Header
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        discoveredCount={filteredCount}
        totalCount={totalCount}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <TypeFilterBar
        selectedTypes={selectedTypes}
        onToggleType={toggleType}
        onReset={resetTypes}
      />

      <div className="flex-1 flex overflow-hidden">
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {pokemonList.length > 0 ? (
            <PokemonGrid
              pokemonList={pokemonList}
              selectedId={selectedPokemon?.id ?? null}
              onSelectPokemon={(pokemon) => selectPokemon(pokemon.id)}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <p className="font-display text-lg text-text-muted">
                Aucun Pokémon ne correspond à votre recherche.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  resetTypes();
                }}
                className="mt-3 text-xs font-semibold text-brand underline hover:text-brand-hover transition-colors"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </main>

        {selectedPokemon && (
          <aside className="hidden lg:block w-95 xl:w-105 shrink-0 bg-bg-elevated overflow-y-auto p-6 border-l border-border transition-colors duration-300 sticky">
            <DetailPanel
              pokemon={selectedPokemon}
              onPrev={goToPrev}
              onNext={goToNext}
              hasPrev={hasPrev}
              hasNext={hasNext}
              onSelectPokemon={selectPokemon}
              allPokemon={pokedexData}
            />
          </aside>
        )}

      </div>
    </div>
  );
}