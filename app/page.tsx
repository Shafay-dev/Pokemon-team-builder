"use client";

import { useState, useEffect } from "react";
import { SearchBar } from "@/components/pokemon/search-bar";
import { PokemonCard } from "@/components/pokemon/pokemon-card";
import { TeamSidebar } from "@/components/team/team-sidebar";
import { TeamSelector } from "@/components/team/team-selector";
import { ThemeToggle } from "@/components/theme-toggle";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { useTeamStore } from "@/lib/store/team-store";
import { searchPokemon } from "@/lib/api/pokemon";
import type { Pokemon, TeamPokemon } from "@/lib/types/pokemon";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "sonner";

export default function Home() {
  const [searchResult, setSearchResult] = useState<Pokemon | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  const {
    teams,
    activeTeamId,
    createTeam,
    deleteTeam,
    renameTeam,
    setActiveTeam,
    addPokemonToTeam,
    removePokemonFromTeam,
    getActiveTeam,
    getTeamStats,
  } = useTeamStore();

  const activeTeam = getActiveTeam();

  // Hydrate zustand store so that data loads from localstorge
  useEffect(() => {
    const rehydrate = async () => {
      await useTeamStore.persist.rehydrate();
      setIsHydrated(true);
    };
    rehydrate();
  }, []);

  // Create default team if none exists
  useEffect(() => {
    if (!isHydrated) return;
    
    if (teams.length === 0) {
      createTeam("My First Team");
    } else if (!activeTeamId && teams.length > 0) {
      setActiveTeam(teams[0].id);
    }
  }, [teams, activeTeamId, createTeam, setActiveTeam, isHydrated]);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    const result = await searchPokemon(query);
    setSearchResult(result);
    setIsLoading(false);

    if (!result) {
      toast.error("Pokémon not found", {
        description: `No Pokémon found with the name "${query}"`,
      });
    }
  };

  const handleAddPokemon = (pokemon: Pokemon) => {
    if (!activeTeam) {
      toast.error("No active team", {
        description: "Please create a team first",
      });
      return;
    }

    const teamPokemon: TeamPokemon = {
      id: pokemon.id,
      name: pokemon.name,
      image: pokemon.sprites.other["official-artwork"].front_default,
      types: pokemon.types.map((t) => t.type.name),
      baseExperience: pokemon.base_experience,
    };

    const success = addPokemonToTeam(activeTeam.id, teamPokemon);

    if (success) {
      toast.success("Pokémon added! ", {
        description: `${pokemon.name} has been added to your team.`,
      });
      setIsMobileSidebarOpen(false);
    } else {
      const isDuplicate = activeTeam.pokemon.some((p) => p.id === pokemon.id);
      toast.error("Cannot add Pokémon", {
        description: isDuplicate
          ? "This Pokémon is already in your team."
          : "Your team is full (maximum 6 Pokémon).",
      });
    }
  };

  const handleRemovePokemon = (pokemonId: number) => {
    if (activeTeam) {
      const pokemon = activeTeam.pokemon.find((p) => p.id === pokemonId);
      removePokemonFromTeam(activeTeam.id, pokemonId);
      toast.success("Pokémon removed", {
        description: pokemon
          ? `${pokemon.name} has been removed from your team.`
          : "The Pokémon has been removed from your team.",
      });
    }
  };

  const handleDeleteTeam = (teamId: string) => {
    if (teams.length === 1) {
      toast.error("Cannot delete", {
        description: "You must have at least one team.",
      });
      return;
    }
    deleteTeam(teamId);
    toast.success("Team deleted", {
      description: "The team has been deleted successfully.",
    });
  };

  const stats = activeTeam
    ? getTeamStats(activeTeam.id)
    : { totalTypes: 0, averageBaseExperience: 0 };

  // Don't render until hydrated to prevent hydration mismatch otherwise flashes
  if (!isHydrated) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden relative">
      {/* Animated Background - Full Screen from aceternityui*/}
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <BackgroundRippleEffect rows={17} cols={32} cellSize={56} />
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10 pointer-events-none">
        {/* Header */}
        <header className="border-b bg-background/95 backdrop-blur p-4 flex items-center justify-between pointer-events-auto">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Pokémon Team Builder
            </h1>
            <p className="text-sm text-muted-foreground hidden sm:block">
              Search for Pokémon and build your dream team!
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Mobile menu button */}
            <Sheet open={isMobileSidebarOpen} onOpenChange={setIsMobileSidebarOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
            <SheetContent side="right" className="w-[400px] p-0">
              <div className="p-4 border-b">
                <TeamSelector
                  teams={teams}
                  activeTeamId={activeTeamId}
                  onSelectTeam={setActiveTeam}
                  onCreateTeam={createTeam}
                  onRenameTeam={renameTeam}
                  onDeleteTeam={handleDeleteTeam}
                />
              </div>
              {activeTeam && (
                <TeamSidebar
                  pokemon={activeTeam.pokemon}
                  onRemove={handleRemovePokemon}
                  stats={stats}
                />
              )}
            </SheetContent>
          </Sheet>
          </div>
        </header>

        {/* Search and Results */}
        <div className="flex-1 overflow-auto p-4 md:p-8 pointer-events-none">
          <div className="max-w-4xl mx-auto w-full space-y-6 pointer-events-auto">
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />

            {isLoading && (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
                <p className="mt-4 text-muted-foreground">Searching...</p>
              </div>
            )}

            {!isLoading && searchResult && (
              <div className="max-w-sm mx-auto">
                <PokemonCard
                  pokemon={{
                    id: searchResult.id,
                    name: searchResult.name,
                    image:
                      searchResult.sprites.other["official-artwork"]
                        .front_default,
                    types: searchResult.types.map((t) => t.type.name),
                    baseExperience: searchResult.base_experience,
                  }}
                  onAdd={() => handleAddPokemon(searchResult)}
                  isAdded={activeTeam?.pokemon.some(
                    (p) => p.id === searchResult.id
                  )}
                />
              </div>
            )}

            {!isLoading && !searchResult && (
              <div className="text-center py-12 text-muted-foreground">
                <svg
                  className="mx-auto h-32 w-32 opacity-20"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <p className="mt-4 text-lg">Start searching for Pokémon!</p>
                <p className="text-sm mt-2">
                  Try searching for &quot;pikachu&quot;, &quot;charizard&quot;, or any
                  other Pokémon
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-[480px] border-l bg-sidebar/95 backdrop-blur overflow-hidden relative z-10 pointer-events-auto">
        <div className="p-4 border-b">
          <TeamSelector
            teams={teams}
            activeTeamId={activeTeamId}
            onSelectTeam={setActiveTeam}
            onCreateTeam={createTeam}
            onRenameTeam={renameTeam}
            onDeleteTeam={handleDeleteTeam}
          />
        </div>
        {activeTeam && (
          <TeamSidebar
            pokemon={activeTeam.pokemon}
            onRemove={handleRemovePokemon}
            stats={stats}
          />
        )}
      </div>
    </div>
  );
}