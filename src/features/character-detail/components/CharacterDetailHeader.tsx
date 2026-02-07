import { ArrowLeft, Heart, RotateCcw, Trash2 } from "lucide-react";

interface CharacterDetailHeaderProps {
  characterName: string;
  characterId: string;
  isFavorite: boolean;
  isDeleted: boolean;
  onBack: () => void;
  onToggleFavorite: () => void;
  onToggleDelete: () => void;
}

export const CharacterDetailHeader = ({
  characterName,
  isFavorite,
  isDeleted,
  onBack,
  onToggleFavorite,
  onToggleDelete,
}: CharacterDetailHeaderProps) => {
  return (
    <>
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-300 hover:text-accent-400 mb-8 transition-colors group bg-dark-800/50 px-4 py-2 rounded-lg border border-primary-500/20 hover:border-accent-500/50"
      >
        <ArrowLeft
          size={20}
          className="group-hover:-translate-x-1 transition-transform"
        />
        <span className="font-medium">Back to Characters</span>
      </button>

      <div className="flex justify-between items-start mb-4">
        <h1 className="text-4xl font-bold text-gray-900">{characterName}</h1>
        <div className="flex space-x-2">
          <button
            onClick={onToggleFavorite}
            className={`p-3 rounded-full transition-colors ${
              isFavorite
                ? "bg-red-500 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-red-500 hover:text-white"
            }`}
          >
            <Heart size={24} fill={isFavorite ? "currentColor" : "none"} />
          </button>
          <button
            onClick={onToggleDelete}
            className={`p-3 rounded-full transition-colors ${
              isDeleted
                ? "bg-green-500 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-red-500 hover:text-white"
            }`}
          >
            {isDeleted ? <RotateCcw size={24} /> : <Trash2 size={24} />}
          </button>
        </div>
      </div>
    </>
  );
};
