import DetailNavigation from "./DetailNavigation";
import DetailHeader from "./DetailHeader";
import DexEntry from "./DexEntry";
import QuickStats from "./QuickStats";
import StatsRadar from "./StatsRadar";
import StatsBarList from "./StatsBarList";
import AbilitiesList from "./AbilitiesList";
import WeaknessesList from "./WeaknessesList";
import EvolutionChain from "./EvolutionChain";

export default function DetailPanel({ 
  pokemon, 
  onPrev, 
  onNext, 
  hasPrev, 
  hasNext, 
  onSelectPokemon,
  allPokemon = []
}) {
  if (!pokemon) return null;

  const stats = pokemon.stats || {};
  const statTotal =
    (stats.hp || 0) +
    (stats.attack || 0) +
    (stats.defense || 0) +
    (stats.specialAttack || 0) +
    (stats.specialDefense || 0) +
    (stats.speed || 0);

  const formattedAbilities = pokemon.abilities?.map((a) => 
    typeof a === "string" ? a : `${a.name}${a.isHidden ? " (Hidden)" : ""}`
  ) || [];

  const formattedWeaknesses = pokemon.weaknesses?.map((w) => 
    typeof w === "string" ? w : w.type
  ) || [];

  return (
    <div className="flex flex-col items-center w-full pb-8">
      <DetailHeader
        id={pokemon.id}
        name={pokemon.name}
        imageUrl={pokemon.imageUrl}
        types={pokemon.types}
      />

      <DexEntry description={pokemon.dexEntry} />

      <QuickStats
        height={pokemon.heightM}
        weight={pokemon.weightKg}
        baseExp={pokemon.baseXp}
        statTotal={statTotal}
      />

      <div className="w-full mt-2">
        <span className="font-pixel text-[9px] text-text-muted tracking-wider uppercase block mb-1">
          CAPACITIES
        </span>

        <StatsRadar stats={stats} />

        <div className="flex flex-col items-center my-2">
          <span className="font-pixel text-[9px] text-text-muted uppercase">TOTAL</span>
          <span className="font-display font-bold text-xl text-amber-400">{statTotal}</span>
        </div>

        <StatsBarList stats={stats} />
      </div>

      <AbilitiesList abilities={formattedAbilities} />

      <WeaknessesList weaknesses={formattedWeaknesses} />

      {pokemon.evolutionChain && (
        <EvolutionChain 
          evolutionChain={pokemon.evolutionChain} 
          allPokemon={allPokemon}
          onSelectPokemon={onSelectPokemon} 
        />
      )}

      <DetailNavigation 
        onPrev={onPrev} 
        onNext={onNext} 
        hasPrev={hasPrev} 
        hasNext={hasNext} 
      />
    </div>
  );
}