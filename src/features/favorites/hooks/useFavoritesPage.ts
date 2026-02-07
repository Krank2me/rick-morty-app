import { useQuery } from "@apollo/client";
import { GET_CHARACTERS } from "../../../shared/graphql/queries";
import { CharactersResponse } from "../../../shared/types/character";
import { useFavorites } from "../context/FavoritesContext";

export const useFavoritesPage = () => {
  const { favorites } = useFavorites();

  const { loading, error, data } = useQuery<CharactersResponse>(
    GET_CHARACTERS,
    {
      variables: { page: 1 },
    },
  );

  const favoriteCharacters = data?.characters?.results.filter((char) =>
    favorites.includes(char.id),
  );

  const handleDelete = () => {
    // Trigger re-render if needed
  };

  return {
    loading,
    error,
    favoriteCharacters,
    handleDelete,
  };
};
