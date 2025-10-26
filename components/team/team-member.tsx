"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { TeamPokemon } from "@/lib/types/pokemon";

interface TeamMemberProps {
  pokemon: TeamPokemon;
  onRemove: (id: number) => void;
}

const typeColors: Record<string, string> = {
  normal: "bg-gray-400",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  electric: "bg-yellow-400",
  grass: "bg-green-500",
  ice: "bg-cyan-400",
  fighting: "bg-red-600",
  poison: "bg-purple-500",
  ground: "bg-yellow-600",
  flying: "bg-indigo-400",
  psychic: "bg-pink-500",
  bug: "bg-lime-500",
  rock: "bg-yellow-700",
  ghost: "bg-purple-700",
  dragon: "bg-indigo-700",
  dark: "bg-gray-700",
  steel: "bg-gray-500",
  fairy: "bg-pink-400",
};

export function TeamMember({ pokemon, onRemove }: TeamMemberProps) {
  return (
    <div className="flex items-center gap-2 p-2 rounded-lg bg-card border hover:shadow-md transition-shadow">
      <div className="relative w-16 h-16 shrink-0">
        <Image
          src={pokemon.image}
          alt={pokemon.name}
          fill
          className="object-contain"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold capitalize truncate text-sm">
          {pokemon.name}
        </h3>
        <div className="flex flex-wrap gap-1 mt-1">
          {pokemon.types.map((type) => (
            <Badge
              key={type}
              className={`${typeColors[type] || "bg-gray-400"} text-white text-xs capitalize py-0 px-1.5`}
            >
              {type}
            </Badge>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          EXP: {pokemon.baseExperience}
        </p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onRemove(pokemon.id)}
        className="shrink-0 h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}