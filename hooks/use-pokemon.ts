import { useState, useCallback } from "react";
import { searchPokemon } from "@/lib/api/pokemon";
import type { Pokemon } from "@/lib/types/pokemon";

export function usePokemon() {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (query: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await searchPokemon(query);
      setPokemon(result);
      
      if (!result) {
        setError("Pokémon not found");
      }
    } catch {
      setError("Failed to fetch Pokémon");
      setPokemon(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setPokemon(null);
    setError(null);
  }, []);

  return {
    pokemon,
    isLoading,
    error,
    search,
    reset,
  };
}