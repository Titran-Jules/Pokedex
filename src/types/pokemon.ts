export type PokemonType =
  | "normal" | "fire" | "water" | "electric" | "grass" | "ice"
  | "fighting" | "poison" | "ground" | "flying" | "psychic"
  | "bug" | "rock" | "ghost" | "dragon";

export interface Stat {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export interface Ability {
  name: string;
  isHidden: boolean;
}

export interface Weakness {
  type: PokemonType;
  multiplier: 2 | 4;
}

export interface EvolutionStep {
  pokemonId: number;
  levelRequired: number | null;
}

export interface Pokemon {
  id: number;
  name: string;
  types: PokemonType[];
  dexEntry: string;
  heightM: number;
  weightKg: number;
  baseXp: number;
  stats: Stat;
  abilities: Ability[];
  weaknesses: Weakness[];
  evolutionChain: EvolutionStep[];
  imageUrl: string;
  shinyImageUrl: string;
}