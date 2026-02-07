import { CharacterDetailHeader } from "../features/character-detail/components/CharacterDetailHeader";
import { CharacterInfo } from "../features/character-detail/components/CharacterInfo";
import { EpisodeList } from "../features/character-detail/components/EpisodeList";
import { useCharacterDetail } from "../features/character-detail/hooks/useCharacterDetail";
import { CommentSection } from "../features/comments/components/CommentSection";

export const CharacterDetailPage = () => {
  const {
    character,
    loading,
    error,
    deleted,
    isFavorite,
    handleFavoriteClick,
    handleDeleteClick,
    handleBackClick,
    getStatusColor,
  } = useCharacterDetail();

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent-400 border-t-transparent"></div>
        <p className="text-gray-300 mt-4 text-lg">
          Loading character details...
        </p>
      </div>
    );
  }

  if (error || !character) {
    return (
      <div className="bg-red-900/20 border border-red-500/50 rounded-2xl p-8 text-center backdrop-blur-sm">
        <p className="text-red-400 font-bold text-xl mb-4">
          Error loading character
        </p>
        <button onClick={handleBackClick} className="btn-primary mt-4">
          Go Back Home
        </button>
      </div>
    );
  }

  return (
    <div>
      <CharacterDetailHeader
        characterName={character.name}
        characterId={character.id}
        isFavorite={isFavorite}
        isDeleted={deleted}
        onBack={handleBackClick}
        onToggleFavorite={handleFavoriteClick}
        onToggleDelete={handleDeleteClick}
      />

      <div
        className={`bg-dark-800/50 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-primary-500/20 ${deleted ? "opacity-50 grayscale" : ""}`}
      >
        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={character.image}
              alt={character.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:w-2/3 p-8">
            <CharacterInfo
              character={character}
              getStatusColor={getStatusColor}
            />
            <EpisodeList episodes={character.episode || []} />
          </div>
        </div>
      </div>

      <div className="mt-8">
        <CommentSection characterId={character.id} />
      </div>
    </div>
  );
};
