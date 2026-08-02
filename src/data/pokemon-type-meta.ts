import type { PokemonType } from "./pokemon-type";

interface TypeMeta {
  label: string;
  activeClass: string;
  textClass: string;
}

export const typeMeta: Record<PokemonType, TypeMeta> = {
  normal: { label: "Normal", activeClass: "bg-type-normal/15 border-type-normal text-type-normal", textClass: "text-type-normal" },
  fire: { label: "Fire", activeClass: "bg-type-fire/15 border-type-fire text-type-fire", textClass: "text-type-fire" },
  water: { label: "Water", activeClass: "bg-type-water/15 border-type-water text-type-water", textClass: "text-type-water" },
  electric: { label: "Electric", activeClass: "bg-type-electric/15 border-type-electric text-type-electric", textClass: "text-type-electric" },
  grass: { label: "Grass", activeClass: "bg-type-grass/15 border-type-grass text-type-grass", textClass: "text-type-grass" },
  ice: { label: "Ice", activeClass: "bg-type-ice/15 border-type-ice text-type-ice", textClass: "text-type-ice" },
  fighting: { label: "Fighting", activeClass: "bg-type-fighting/15 border-type-fighting text-type-fighting", textClass: "text-type-fighting" },
  poison: { label: "Poison", activeClass: "bg-type-poison/15 border-type-poison text-type-poison", textClass: "text-type-poison" },
  ground: { label: "Ground", activeClass: "bg-type-ground/15 border-type-ground text-type-ground", textClass: "text-type-ground" },
  flying: { label: "Flying", activeClass: "bg-type-flying/15 border-type-flying text-type-flying", textClass: "text-type-flying" },
  psychic: { label: "Psychic", activeClass: "bg-type-psychic/15 border-type-psychic text-type-psychic", textClass: "text-type-psychic" },
  bug: { label: "Bug", activeClass: "bg-type-bug/15 border-type-bug text-type-bug", textClass: "text-type-bug" },
  rock: { label: "Rock", activeClass: "bg-type-rock/15 border-type-rock text-type-rock", textClass: "text-type-rock" },
  ghost: { label: "Ghost", activeClass: "bg-type-ghost/15 border-type-ghost text-type-ghost", textClass: "text-type-ghost" },
  dragon: { label: "Dragon", activeClass: "bg-type-dragon/15 border-type-dragon text-type-dragon", textClass: "text-type-dragon" },
  dark: { label: "Dark", activeClass: "bg-type-dark/15 border-type-dark text-type-dark", textClass: "text-type-dark" },
  steel: { label: "Steel", activeClass: "bg-type-steel/15 border-type-steel text-type-steel", textClass: "text-type-steel" },
  fairy: { label: "Fairy", activeClass: "bg-type-fairy/15 border-type-fairy text-type-fairy", textClass: "text-type-fairy" },
};