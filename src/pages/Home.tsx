import { CharacterListHeader } from "../features/characters/components/CharacterListHeader";
import { CharacterListItem } from "../features/characters/components/CharacterListItem";
import { FiltersModal } from "../features/characters/components/FiltersModal";
import { useCharacterFilters } from "../features/characters/hooks/useCharacterFilters";
import { useCharacterNavigation } from "../features/characters/hooks/useCharacterNavigation";
import { useCharacters } from "../features/characters/hooks/useCharacters";
import { useCharacterComments } from "../features/comments/hooks/useCharacterComments";
import { useFavorites } from "../features/favorites/context/FavoritesContext";
import { CharacterDetails } from "../shared/components/CharacterDetails";

export const Home = () => {
  const { toggleFavorite, isFavorite } = useFavorites();

  const filters = useCharacterFilters();

  const {
    loading,
    error,
    starredCharacters,
    regularCharacters,
    selectedCharacter,
    setSelectedCharacter,
    toggleDelete,
  } = useCharacters({
    searchTerm: filters.searchTerm,
    statusFilter: filters.statusFilter,
    speciesFilter: filters.speciesFilter,
    genderFilter: filters.genderFilter,
    sortOrder: filters.sortOrder,
    characterFilter: filters.characterFilter,
    isFavorite,
  });

  const { handleCharacterClick } = useCharacterNavigation(setSelectedCharacter);

  const {
    newComment,
    setNewComment,
    getCharacterComments,
    addComment,
    formatDate,
  } = useCharacterComments();

  return (
    <div className="flex flex-col lg:flex-row h-screen lg:h-[calc(100vh-4rem)] bg-gray-50">
      <div className="w-full lg:w-80 bg-white lg:border-r border-gray-200 flex flex-col h-screen lg:h-auto">
        <CharacterListHeader
          searchTerm={filters.searchTerm}
          onSearchChange={filters.setSearchTerm}
          sortOrder={filters.sortOrder}
          onSortChange={filters.setSortOrder}
          showFilters={filters.showFilters}
          onToggleFilters={() => filters.setShowFilters(!filters.showFilters)}
        />

        <FiltersModal
          showFilters={filters.showFilters}
          onClose={() => filters.setShowFilters(false)}
          characterFilter={filters.characterFilter}
          onCharacterFilterChange={filters.setCharacterFilter}
          statusFilter={filters.statusFilter}
          onStatusFilterChange={filters.setStatusFilter}
          speciesFilter={filters.speciesFilter}
          onSpeciesFilterChange={filters.setSpeciesFilter}
          genderFilter={filters.genderFilter}
          onGenderFilterChange={filters.setGenderFilter}
        />

        <div className="flex-1 overflow-y-auto">
          {loading && (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            </div>
          )}

          {error && (
            <div className="p-4 text-center text-red-600 text-sm">
              Error loading characters
            </div>
          )}

          {!loading && !error && (
            <>
              {starredCharacters.length > 0 && (
                <div className="mb-4">
                  <div className="px-4 lg:px-6 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Starred Characters ({starredCharacters.length})
                  </div>
                  {starredCharacters.map((character) => (
                    <CharacterListItem
                      key={character.id}
                      character={character}
                      isSelected={selectedCharacter?.id === character.id}
                      isFavorite={true}
                      onClick={() => handleCharacterClick(character)}
                      onToggleFavorite={() => toggleFavorite(character.id)}
                      onToggleDelete={() => toggleDelete(character.id)}
                    />
                  ))}
                </div>
              )}

              {regularCharacters.length > 0 && (
                <div>
                  <div className="px-4 lg:px-6 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Characters ({regularCharacters.length})
                  </div>
                  {regularCharacters.map((character) => (
                    <CharacterListItem
                      key={character.id}
                      character={character}
                      isSelected={selectedCharacter?.id === character.id}
                      isFavorite={false}
                      onClick={() => handleCharacterClick(character)}
                      onToggleFavorite={() => toggleFavorite(character.id)}
                      onToggleDelete={() => toggleDelete(character.id)}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <CharacterDetails
        character={selectedCharacter}
        comments={
          selectedCharacter ? getCharacterComments(selectedCharacter.id) : []
        }
        newComment={newComment}
        onCommentChange={setNewComment}
        onAddComment={() =>
          selectedCharacter && addComment(selectedCharacter.id, newComment)
        }
        formatDate={formatDate}
      />
    </div>
  );
};
