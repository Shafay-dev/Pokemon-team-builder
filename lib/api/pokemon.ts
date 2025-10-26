import type { Pokemon } from '@/lib/types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export async function searchPokemon(query: string): Promise<Pokemon | null> {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${query.toLowerCase()}`);
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.error('Error fetching Pokemon:', error);
    return null;
  }
}

export async function getPokemonList(limit: number = 151): Promise<{ name: string; url: string }[]> {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}`);
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching Pokemon list:', error);
    return [];
  }
}