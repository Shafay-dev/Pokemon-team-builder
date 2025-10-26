"use client";

import { PokemonCard } from "./pokemon-card";
import type { TeamPokemon } from "@/lib/types/pokemon";

interface PokemonGridProps {
  pokemon: TeamPokemon[];
  onAdd: (pokemon: TeamPokemon) => void;
  addedPokemonIds?: number[];
}

export function PokemonGrid({ pokemon, onAdd, addedPokemonIds = [] }: PokemonGridProps) {
  if (pokemon.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No Pokémon found. Try searching for one!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {pokemon.map((p) => (
        <PokemonCard
          key={p.id}
          pokemon={p}
          onAdd={onAdd}
          isAdded={addedPokemonIds.includes(p.id)}
        />
      ))}
    </div>
  );
}