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

async function getJson<T>(url: string, attempt = 1): Promise<T> {
    const res = await fetch(url);

    if (!res.ok) {
        const isTransient = res.status >= 500 || res.status === 429;
        const maxAttempts = 4;

        if (isTransient && attempt < maxAttempts) {
            const delayMs = 500 * 2 ** (attempt - 1);
            console.warn(
                `  → ${res.status} sur ${url}, nouvelle tentative dans ${delayMs}ms (${attempt}/${maxAttempts})`
            );
            await new Promise((resolve) => setTimeout(resolve, delayMs));
            return getJson<T>(url, attempt + 1);
        }

        throw new Error(`Fetch failed: ${url} (${res.status})`);
    }

    return res.json() as Promise<T>;
}

function englishText(
    entries: { language: { name: string }; flavor_text?: string }[],
    field: "flavor_text"
): string {
    const en = entries.find((e) => e.language.name === "en");
    const value = en?.[field] ?? "";
    return value.replace(/\f|\n/g, " ").trim();
}

function formatName(rawName: string): string {
    return rawName
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

async function getWeaknesses(types: PokemonType[]): Promise<Weakness[]> {
    const multiplierByType = new Map<PokemonType, number>();

    for (const type of types) {
        const typeData = await getJson<{
            damage_relations: { double_damage_from: { name: string }[] };
        }>(`${BASE_URL}/type/${type}`);

        for (const t of typeData.damage_relations.double_damage_from) {
            const key = t.name as PokemonType;
            multiplierByType.set(key, (multiplierByType.get(key) ?? 1) * 2);
        }
    }

    return Array.from(multiplierByType.entries())
        .filter(([, multiplier]) => multiplier >= 2)
        .map(([type, multiplier]) => ({
            type,
            multiplier: multiplier as 2 | 4,
        }));
}

async function getEvolutionChain(
    speciesUrl: string,
    currentId: number
): Promise<EvolutionStep[]> {
    const species = await getJson<{ evolution_chain: { url: string } }>(speciesUrl);
    const evoData = await getJson<{
        chain: {
            species: { url: string };
            evolves_to: unknown[];
            evolution_details?: { min_level: number | null }[];
        };
    }>(species.evolution_chain.url);

    const steps: EvolutionStep[] = [];

    function idFromUrl(url: string): number {
        const match = url.match(/\/pokemon-species\/(\d+)\//);
        return match ? Number(match[1]) : 0;
    }

    function walk(node: typeof evoData.chain, levelRequired: number | null) {
        steps.push({
            pokemonId: idFromUrl(node.species.url),
            levelRequired,
        });
        for (const next of node.evolves_to as (typeof evoData.chain)[]) {
            const nextLevel = next.evolution_details?.[0]?.min_level ?? null;
            walk(next, nextLevel);
        }
    }

    walk(evoData.chain, null);
    return steps;
}

async function buildPokemon(id: number): Promise<Pokemon> {
    const [pokemon, species] = await Promise.all([
        getJson<{
            name: string;
            types: { type: { name: string } }[];
            height: number;
            weight: number;
            base_experience: number;
            stats: { base_stat: number; stat: { name: string } }[];
            abilities: { ability: { name: string }; is_hidden: boolean }[];
            sprites: {
                other: {
                    "official-artwork": {
                        front_default: string | null;
                        front_shiny: string | null;
                    };
                };
            };
        }>(`${BASE_URL}/pokemon/${id}`),
        getJson<{
            flavor_text_entries: { language: { name: string }; flavor_text: string; version: { name: string } }[];
            evolution_chain: { url: string };
        }>(`${BASE_URL}/pokemon-species/${id}`),
    ]);

    const types = pokemon.types.map((t) => t.type.name as PokemonType);

    const statMap: Record<string, keyof Stat> = {
        hp: "hp",
        attack: "attack",
        defense: "defense",
        "special-attack": "specialAttack",
        "special-defense": "specialDefense",
        speed: "speed",
    };
    const stats = pokemon.stats.reduce((acc, s) => {
        const key = statMap[s.stat.name];
        if (key) acc[key] = s.base_stat;
        return acc;
    }, {} as Stat);

    const abilities: Ability[] = pokemon.abilities.map((a) => ({
        name: a.ability.name,
        isHidden: a.is_hidden,
    }));

    const redVersionEntry = species.flavor_text_entries.filter(
        (e) => e.version.name === "red"
    );

    const dexEntry = englishText(redVersionEntry, "flavor_text");

    const [weaknesses, evolutionChain] = await Promise.all([
        getWeaknesses(types),
        getEvolutionChain(`${BASE_URL}/pokemon-species/${id}`, id),
    ]);

    return {
        id,
        name: formatName(pokemon.name),
        types,
        dexEntry,
        heightM: pokemon.height / 10,
        weightKg: pokemon.weight / 10,
        baseXp: pokemon.base_experience,
        stats,
        abilities,
        weaknesses,
        evolutionChain,
        imageUrl: pokemon.sprites.other["official-artwork"].front_default ?? "",
        shinyImageUrl: pokemon.sprites.other["official-artwork"].front_shiny ?? "",
    };
}

async function main() {
    const results: Pokemon[] = [];

    for (let id = 1; id <= GEN1; id++) {
        console.log(`Fetching #${String(id).padStart(3, "0")}...`);
        const pokemon = await buildPokemon(id);
        results.push(pokemon);
    }

    await writeFile(
        "src/data/pokedex.json",
        JSON.stringify(results, null, 2),
        "utf-8"
    );
    console.log("Pokedex data written to src/data/pokedex.json");
}

main().catch((err) => {
    console.error("Error:", err);
    process.exit(1);
});