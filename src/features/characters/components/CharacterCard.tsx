import { Heart, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../../favorites/context/FavoritesContext";
import { Character } from "../../../shared/types/character";
import { isDeleted, toggleDeleteCharacter } from "../../../shared/utils/localStorage";

interface CharacterCardProps {
  character: Character;
  onDelete?: () => void;
}

export const CharacterCard = ({ character, onDelete }: CharacterCardProps) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [deleted, setDeleted] = useState(isDeleted(character.id));

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(character.id);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const isNowDeleted = toggleDeleteCharacter(character.id);
    setDeleted(isNowDeleted);
    if (onDelete) onDelete();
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

  return (
    <Link to={`/character/${character.id}`} className="block">
      <div className={`card group ${deleted ? "opacity-50" : ""}`}>
        <div className="relative overflow-hidden">
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />

          <div className="absolute top-2 right-2 flex space-x-2">
            <button
              onClick={handleFavoriteClick}
              className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                isFavorite(character.id)
                  ? "bg-red-500 text-white"
                  : "bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white"
              }`}
            >
              <Heart
                size={20}
                fill={isFavorite(character.id) ? "currentColor" : "none"}
              />
            </button>
            <button
              onClick={handleDeleteClick}
              className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                deleted
                  ? "bg-green-500 text-white"
                  : "bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white"
              }`}
            >
              {deleted ? <RotateCcw size={20} /> : <Trash2 size={20} />}
            </button>
          </div>

          <div className="absolute bottom-2 left-2">
            <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full">
              <div
                className={`w-2 h-2 rounded-full ${getStatusColor(character.status)}`}
              />
              <span className="text-white text-sm font-medium">
                {character.status}
              </span>
            </div>
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
            {character.name}
          </h3>
          <div className="space-y-1 text-sm text-gray-600">
            <p>
              <span className="font-medium">Species:</span> {character.species}
            </p>
            {character.type && (
              <p>
                <span className="font-medium">Type:</span> {character.type}
              </p>
            )}
            <p>
              <span className="font-medium">Gender:</span> {character.gender}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};
