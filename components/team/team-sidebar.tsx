"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { TeamMember } from "./team-member";
import { TeamStats } from "./team-stats";
import type { TeamPokemon } from "@/lib/types/pokemon";

interface TeamSidebarProps {
  pokemon: TeamPokemon[];
  onRemove: (id: number) => void;
  stats: {
    totalTypes: number;
    averageBaseExperience: number;
  };
}

export function TeamSidebar({ pokemon, onRemove, stats }: TeamSidebarProps) {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="p-4 shrink-0">
        <h2 className="text-xl font-bold">Current Team</h2>
        <p className="text-sm text-muted-foreground">
          {pokemon.length}/6 Pokémon
        </p>
        <div className="mt-2 w-full bg-secondary rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all"
            style={{ width: `${(pokemon.length / 6) * 100}%` }}
          />
        </div>
      </div>

      {/* Team Stats at Top  */}
      {pokemon.length > 0 && (
        <>
          <Separator />
          <div className="px-4 py-2 shrink-0">
            <TeamStats stats={stats} pokemonCount={pokemon.length} />
          </div>
        </>
      )}

      <Separator />

      <ScrollArea className="flex-1 overflow-y-auto">
        <div className="p-4">
          {pokemon.length === 0 ? (
            <div className="text-center text-muted-foreground py-12 px-4">
              <div className="mb-4">
                <svg
                  className="mx-auto h-24 w-24 opacity-20"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  />
                </svg>
              </div>
              <p className="font-medium">Your team is empty</p>
              <p className="text-sm mt-2">
                Search for Pokémon and add them to build your dream team!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {pokemon.map((p) => (
                <TeamMember key={p.id} pokemon={p} onRemove={onRemove} />
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}