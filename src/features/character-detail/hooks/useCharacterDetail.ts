import { useQuery } from "@apollo/client";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useFavorites } from "../../favorites/context/FavoritesContext";
import { GET_CHARACTER } from "../../../shared/graphql/queries";
import { CharacterResponse } from "../../../shared/types/character";
import { isDeleted, toggleDeleteCharacter } from "../../../shared/utils/localStorage";

export const useCharacterDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [deleted, setDeleted] = useState(isDeleted(id || ""));

  const { loading, error, data } = useQuery<CharacterResponse>(GET_CHARACTER, {
    variables: { id },
    skip: !id,
  });

  const handleFavoriteClick = () => {
    if (id) toggleFavorite(id);
  };

  const handleDeleteClick = () => {
    if (id) {
      const isNowDeleted = toggleDeleteCharacter(id);
      setDeleted(isNowDeleted);
    }
  };

  const handleBackClick = () => {
    navigate("/");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Alive":
        return "bg-green-500";
      case "Dead":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return {
    character: data?.character,
    loading,
    error,
    deleted,
    isFavorite: id ? isFavorite(id) : false,
    handleFavoriteClick,
    handleDeleteClick,
    handleBackClick,
    getStatusColor,
  };
};
