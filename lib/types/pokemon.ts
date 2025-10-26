export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  base_experience: number;
}

export interface TeamPokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
  baseExperience: number;
}

export interface Team {
  id: string;
  name: string;
  pokemon: TeamPokemon[];
  createdAt: Date;
}