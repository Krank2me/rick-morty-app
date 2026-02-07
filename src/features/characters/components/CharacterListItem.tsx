import { Heart, Trash2 } from "lucide-react";
import { Character } from "../../../shared/types/character";

interface CharacterListItemProps {
  character: Character;
  isSelected: boolean;
  isFavorite: boolean;
  onClick: () => void;
  onToggleFavorite: () => void;
  onToggleDelete: () => void;
}

export const CharacterListItem = ({
  character,
  isSelected,
  isFavorite,
  onClick,
  onToggleFavorite,
  onToggleDelete,
}: CharacterListItemProps) => {
  return (
    <button
      onClick={onClick}
      className={`w-full px-4 lg:px-6 py-3 flex items-center space-x-3 hover:bg-${isFavorite ? "purple" : "gray"}-50 transition-colors ${
        isSelected ? `bg-${isFavorite ? "purple" : "gray"}-100` : ""
      }`}
    >
      <img
        src={character.image}
        alt={character.name}
        className="w-10 h-10 rounded-full"
      />
      <div className="flex-1 text-left">
        <div className="font-medium text-gray-900 text-sm">
          {character.name}
        </div>
        <div className="text-xs text-gray-500">{character.species}</div>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className={`${
            isFavorite
              ? "text-green-500 hover:text-green-600"
              : "text-gray-300 hover:text-green-500"
          }`}
        >
          <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleDelete();
          }}
          className="text-gray-400 hover:text-red-500 transition-colors"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </button>
  );
};
