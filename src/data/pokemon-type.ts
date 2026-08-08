export const pokemonTypes = [
  "normal",
  "fire",
  "water",
  "electric",
  "bug",
  "dark",
  "dragon",
  "fairy",
  "fighting",
  "flying",
  "ghost",
  "grass",
  "ground",
  "ice",
  "poison",
  "psychic",
  "rock",
  "steel",
] as const;
 
export type PokemonType = (typeof pokemonTypes)[number];
