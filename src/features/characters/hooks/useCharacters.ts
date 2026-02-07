import { useQuery } from "@apollo/client";
import { useState, useEffect } from "react";
import { GET_CHARACTERS } from "../../../shared/graphql/queries";
import { Character, CharactersResponse } from "../../../shared/types/character";

interface UseCharactersParams {
  searchTerm: string;
  statusFilter: string;
  speciesFilter: string;
  genderFilter: string;
  sortOrder: "asc" | "desc";
  characterFilter: "all" | "starred" | "others";
  isFavorite: (id: string) => boolean;
}

export const useCharacters = ({
  searchTerm,
  statusFilter,
  speciesFilter,
  genderFilter,
  sortOrder,
  characterFilter,
  isFavorite,
}: UseCharactersParams) => {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [deletedCharacters, setDeletedCharacters] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("rickmorty_deleted");
    if (stored) {
      setDeletedCharacters(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("rickmorty_deleted", JSON.stringify(deletedCharacters));
  }, [deletedCharacters]);

  const { loading, error, data } = useQuery<CharactersResponse>(GET_CHARACTERS, {
    variables: {
      page: 1,
      filter: {
        name: searchTerm || undefined,
        status: statusFilter || undefined,
        species: speciesFilter || undefined,
        gender: genderFilter || undefined,
      },
    },
  });

  const isDeleted = (id: string) => deletedCharacters.includes(id);

  const toggleDelete = (id: string) => {
    setDeletedCharacters((prev) =>
      prev.includes(id) ? prev.filter((charId) => charId !== id) : [...prev, id]
    );

    if (selectedCharacter?.id === id) {
      setSelectedCharacter(null);
    }
  };

  let characters = (data?.characters?.results || []).filter(
    (char) => !isDeleted(char.id)
  );

  characters = [...characters].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });

  let starredCharacters: Character[] = [];
  let regularCharacters: Character[] = [];

  if (characterFilter === "all") {
    starredCharacters = characters.filter((char) => isFavorite(char.id));
    regularCharacters = characters.filter((char) => !isFavorite(char.id));
  } else if (characterFilter === "starred") {
    starredCharacters = characters.filter((char) => isFavorite(char.id));
    regularCharacters = [];
  } else if (characterFilter === "others") {
    starredCharacters = [];
    regularCharacters = characters.filter((char) => !isFavorite(char.id));
  }

  if (!selectedCharacter && characters.length > 0) {
    setSelectedCharacter(characters[0]);
  } else if (selectedCharacter && isDeleted(selectedCharacter.id)) {
    setSelectedCharacter(characters.length > 0 ? characters[0] : null);
  }

  return {
    loading,
    error,
    characters,
    starredCharacters,
    regularCharacters,
    selectedCharacter,
    setSelectedCharacter,
    toggleDelete,
  };
};
