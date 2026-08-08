import { useState, useMemo, useCallback, useEffect } from "react";
import type { Pokemon } from "../types/pokemon";

export function useSelectedPokemon(pokemonList: Pokemon[], initialId?: number) {
  const [selectedId, setSelectedId] = useState<number | null>(
    initialId ?? pokemonList[0]?.id ?? null
  );
  
  useEffect(() => {
    if (pokemonList.length > 0 && !pokemonList.some((p) => p.id === selectedId)) {
      if (!selectedId) {
        setSelectedId(pokemonList[0].id);
      }
    }
  }, [pokemonList, selectedId]);

  const currentIndex = useMemo(() => {
    if (selectedId === null) return -1;
    return pokemonList.findIndex((p) => p.id === selectedId);
  }, [pokemonList, selectedId]);

  const selectedPokemon = useMemo(() => {
    if (currentIndex !== -1) {
      return pokemonList[currentIndex];
    }
    return pokemonList[0] || null;
  }, [pokemonList, currentIndex]);

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex !== -1 && currentIndex < pokemonList.length - 1;

  const goToPrev = useCallback(() => {
    if (hasPrev) {
      setSelectedId(pokemonList[currentIndex - 1].id);
    }
  }, [hasPrev, pokemonList, currentIndex]);

  const goToNext = useCallback(() => {
    if (hasNext) {
      setSelectedId(pokemonList[currentIndex + 1].id);
    }
  }, [hasNext, pokemonList, currentIndex]);

  const selectPokemon = useCallback((id: number) => {
    setSelectedId(id);
  }, []);

  return {
    selectedPokemon,
    selectedId,
    selectPokemon,
    goToPrev,
    goToNext,
    hasPrev,
    hasNext,
  };
}