"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import type { TeamPokemon } from "@/lib/types/pokemon";

interface PokemonCardProps {
  pokemon: TeamPokemon;
  onAdd: (pokemon: TeamPokemon) => void;
  isAdded?: boolean;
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

export function PokemonCard({ pokemon, onAdd, isAdded }: PokemonCardProps) {
  return (
    <BackgroundGradient 
      className="rounded-[22px] bg-background"
      containerClassName="w-full"
      animate={true}
    >
      <Card className="overflow-hidden hover:shadow-lg transition-shadow border-0">
        <CardHeader className="pb-3">
          <CardTitle className="capitalize text-lg">{pokemon.name}</CardTitle>
        </CardHeader>
        <CardContent className="pb-3">
          <div className="relative w-full aspect-square mb-3">
            <Image
              src={pokemon.image}
              alt={pokemon.name}
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-wrap gap-1">
            {pokemon.types.map((type) => (
              <Badge
                key={type}
                className={`${typeColors[type] || "bg-gray-400"} text-white capitalize`}
              >
                {type}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Base EXP: {pokemon.baseExperience}
          </p>
        </CardContent>
        <CardFooter>
          <Button
            onClick={() => onAdd(pokemon)}
            disabled={isAdded}
            className="w-full"
            size="sm"
          >
            <Plus className="h-4 w-4 mr-1" />
            {isAdded ? "Added" : "Add to Team"}
          </Button>
        </CardFooter>
      </Card>
    </BackgroundGradient>
  );
}