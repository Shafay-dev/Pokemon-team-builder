import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Team, TeamPokemon } from '@/lib/types/pokemon';

interface TeamStore {
  teams: Team[];
  activeTeamId: string | null;
  
  // Actions
  createTeam: (name: string) => void;
  deleteTeam: (teamId: string) => void;
  renameTeam: (teamId: string, newName: string) => void;
  setActiveTeam: (teamId: string) => void;
  
  addPokemonToTeam: (teamId: string, pokemon: TeamPokemon) => boolean;
  removePokemonFromTeam: (teamId: string, pokemonId: number) => void;
  
  // Getters
  getActiveTeam: () => Team | null;
  getTeamStats: (teamId: string) => {
    totalTypes: number;
    averageBaseExperience: number;
  };
}

export const useTeamStore = create<TeamStore>()(
  persist(
    (set, get) => ({
      teams: [],
      activeTeamId: null,

      createTeam: (name) => {
        const newTeam: Team = {
          id: crypto.randomUUID(),
          name,
          pokemon: [],
          createdAt: new Date(),
        };
        set((state) => ({
          teams: [...state.teams, newTeam],
          activeTeamId: newTeam.id,
        }));
      },

      deleteTeam: (teamId) => {
        set((state) => ({
          teams: state.teams.filter((t) => t.id !== teamId),
          activeTeamId: state.activeTeamId === teamId ? null : state.activeTeamId,
        }));
      },

      renameTeam: (teamId, newName) => {
        set((state) => ({
          teams: state.teams.map((t) =>
            t.id === teamId ? { ...t, name: newName } : t
          ),
        }));
      },

      setActiveTeam: (teamId) => {
        set({ activeTeamId: teamId });
      },

      addPokemonToTeam: (teamId, pokemon) => {
        const state = get();
        const team = state.teams.find((t) => t.id === teamId);
        
        if (!team) return false;
        if (team.pokemon.length >= 6) return false;
        if (team.pokemon.some((p) => p.id === pokemon.id)) return false;

        set({
          teams: state.teams.map((t) =>
            t.id === teamId
              ? { ...t, pokemon: [...t.pokemon, pokemon] }
              : t
          ),
        });
        return true;
      },

      removePokemonFromTeam: (teamId, pokemonId) => {
        set((state) => ({
          teams: state.teams.map((t) =>
            t.id === teamId
              ? { ...t, pokemon: t.pokemon.filter((p) => p.id !== pokemonId) }
              : t
          ),
        }));
      },

      getActiveTeam: () => {
        const state = get();
        return state.teams.find((t) => t.id === state.activeTeamId) || null;
      },

      getTeamStats: (teamId) => {
        const team = get().teams.find((t) => t.id === teamId);
        if (!team || team.pokemon.length === 0) {
          return { totalTypes: 0, averageBaseExperience: 0 };
        }

        const allTypes = new Set(team.pokemon.flatMap((p) => p.types));
        const totalBaseExp = team.pokemon.reduce((sum, p) => sum + p.baseExperience, 0);

        return {
          totalTypes: allTypes.size,
          averageBaseExperience: Math.round(totalBaseExp / team.pokemon.length),
        };
      },
    }),
    {
      name: 'pokemon-teams-storage',
      skipHydration: true,
    }
  )
);