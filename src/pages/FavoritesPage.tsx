import { CharacterCard } from "../features/characters/components/CharacterCard";
import { EmptyFavorites } from "../features/favorites/components/EmptyFavorites";
import { FavoritesHeader } from "../features/favorites/components/FavoritesHeader";
import { useFavoritesPage } from "../features/favorites/hooks/useFavoritesPage";

export const FavoritesPage = () => {
  const { loading, error, favoriteCharacters, handleDelete } =
    useFavoritesPage();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <p className="text-red-800 font-medium">Error loading favorites</p>
      </div>
    );
  }

  return (
    <div>
      <FavoritesHeader />

      {!favoriteCharacters || favoriteCharacters.length === 0 ? (
        <EmptyFavorites />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteCharacters.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};
