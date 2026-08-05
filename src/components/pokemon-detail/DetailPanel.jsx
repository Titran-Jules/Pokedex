import DetailNavigation from "./DetailNavigation";
import DetailHeader from "./DetailHeader";
import DexEntry from "./DexEntry";
import QuickStats from "./QuickStats";
import StatsRadar from "./StatsRadar";
import StatsBarList from "./StatsBarList";
import AbilitiesList from "./AbilitiesList";
import WeaknessesList from "./WeaknessesList";
import EvolutionChain from "./EvolutionChain";

export default function DetailPanel({ pokemon, onPrev, onNext, onSelectPokemon }) {
  if (!pokemon) return null;

  const stats = pokemon.stats || {};
  const statTotal =
    (stats.hp || 0) +
    (stats.attack || 0) +
    (stats.defense || 0) +
    (stats.specialAttack || 0) +
    (stats.specialDefense || 0) +
    (stats.speed || 0);

  return (
    <div className="flex flex-col items-center w-full pb-8">
      <DetailHeader
        id={pokemon.id}
        name={pokemon.name}
        imageUrl={pokemon.imageUrl}
        types={pokemon.types}
      />

      <DexEntry description={pokemon.description} />

      <QuickStats
        height={pokemon.height}
        weight={pokemon.weight}
        baseExp={pokemon.baseExp}
        statTotal={statTotal}
      />

      <div className="w-full mt-2">
        <span className="font-pixel text-[9px] text-text-muted tracking-wider uppercase block mb-1">
          STATISTIQUES DE BASE
        </span>

        <StatsRadar stats={stats} />

        <div className="flex flex-col items-center my-2">
          <span className="font-pixel text-[9px] text-text-muted uppercase">TOTAL</span>
          <span className="font-display font-bold text-xl text-amber-400">{statTotal}</span>
        </div>

        <StatsBarList stats={stats} />
      </div>

      <AbilitiesList abilities={pokemon.abilities} />

      <WeaknessesList weaknesses={pokemon.weaknesses} />

      <EvolutionChain evolutions={pokemon.evolutions} onSelectPokemon={onSelectPokemon} />

      <DetailNavigation onPrev={onPrev} onNext={onNext} />
    </div>
  );
}