export interface Character {
  id: string;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  type: string;
  gender: 'Female' | 'Male' | 'Genderless' | 'unknown';
  origin: {
    name: string;
    dimension?: string;
  };
  location: {
    name: string;
    dimension?: string;
  };
  image: string;
  episode: Array<{
    id: string;
    name: string;
    episode: string;
  }>;
  created: string;
}

export interface CharactersResponse {
  characters: {
    info: {
      count: number;
      pages: number;
      next: number | null;
      prev: number | null;
    };
    results: Character[];
  };
}

export interface CharacterResponse {
  character: Character;
}

export interface FilterOptions {
  status?: 'Alive' | 'Dead' | 'unknown' | '';
  species?: string;
  gender?: 'Female' | 'Male' | 'Genderless' | 'unknown' | '';
  name?: string;
}

export type SortOrder = 'asc' | 'desc';

export interface Comment {
  id: string;
  text: string;
  timestamp: string;
}
