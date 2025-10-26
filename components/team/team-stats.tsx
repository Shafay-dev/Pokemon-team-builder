"use client";

import { TrendingUp, Layers } from "lucide-react";

interface TeamStatsProps {
  stats: {
    totalTypes: number;
    averageBaseExperience: number;
  };
  pokemonCount: number;
}

export function TeamStats({ stats, pokemonCount }: TeamStatsProps) {
  if (pokemonCount === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-wide">Team Stats</h3>
      
      {/* Compact horizontal layout */}
      <div className="grid grid-cols-2 gap-2">
        {/* Total Types */}
        <div className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 border border-primary/10">
          <Layers className="h-4 w-4 text-primary shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] text-muted-foreground">Types</p>
            <p className="text-xl font-bold text-primary">{stats.totalTypes}</p>
          </div>
        </div>

        {/* Average Base EXP */}
        <div className="flex items-center gap-2 p-2 rounded-lg bg-accent/50 border border-accent/90">
          <TrendingUp className="h-4 w-4 text-accent-foreground shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] text-muted-foreground">Avg EXP</p>
            <p className="text-xl font-bold text-accent-foreground">{stats.averageBaseExperience}</p>
          </div>
        </div>
      </div>
    </div>
  );
}