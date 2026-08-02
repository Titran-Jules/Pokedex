import { writeFile } from "node:fs/promises";
import type {
    Pokemon,
    PokemonType,
    Stat,
    Ability,
    Weakness,
    EvolutionStep,
} from "../types/pokemon";

const BASE_URL = "https://pokeapi.co/api/v2";
const GEN1 = 151;

async function getJson<T>(url: string): Promise<T> {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Fetch failed: ${url} (${res.status})`);
    return res.json() as Promise<T>;
}

