interface FiltersModalProps {
  showFilters: boolean;
  onClose: () => void;
  characterFilter: "all" | "starred" | "others";
  onCharacterFilterChange: (value: "all" | "starred" | "others") => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  speciesFilter: string;
  onSpeciesFilterChange: (value: string) => void;
  genderFilter: string;
  onGenderFilterChange: (value: string) => void;
}

export const FiltersModal = ({
  showFilters,
  onClose,
  characterFilter,
  onCharacterFilterChange,
  statusFilter,
  onStatusFilterChange,
  speciesFilter,
  onSpeciesFilterChange,
  genderFilter,
  onGenderFilterChange,
}: FiltersModalProps) => {
  if (!showFilters) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white lg:relative lg:inset-auto lg:z-auto lg:bg-transparent mt-0 lg:mt-4 p-4 lg:p-0 overflow-y-auto lg:overflow-visible">
      <div className="flex items-center justify-between mb-6 lg:hidden">
        <button onClick={onClose} className="text-purple-600">
          <span className="text-2xl">←</span>
        </button>
        <h2 className="text-xl font-bold text-gray-900">Filters</h2>
        <button onClick={onClose} className="text-purple-600 font-medium">
          Done
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs font-medium text-gray-600 mb-2 block">
            Character
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => onCharacterFilterChange("all")}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                characterFilter === "all"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All
            </button>
            <button
              onClick={() => onCharacterFilterChange("starred")}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                characterFilter === "starred"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Starred
            </button>
            <button
              onClick={() => onCharacterFilterChange("others")}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                characterFilter === "others"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Others
            </button>
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-gray-600 mb-2 block">
            Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="w-full py-2 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">All</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-medium text-gray-600 mb-2 block">
            Species
          </label>
          <select
            value={speciesFilter}
            onChange={(e) => onSpeciesFilterChange(e.target.value)}
            className="w-full py-2 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">All</option>
            <option value="Human">Human</option>
            <option value="Alien">Alien</option>
            <option value="Humanoid">Humanoid</option>
            <option value="Robot">Robot</option>
            <option value="Cronenberg">Cronenberg</option>
            <option value="Animal">Animal</option>
            <option value="Mythological Creature">Mythological Creature</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-medium text-gray-600 mb-2 block">
            Gender
          </label>
          <select
            value={genderFilter}
            onChange={(e) => onGenderFilterChange(e.target.value)}
            className="w-full py-2 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">All</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 lg:py-2 bg-purple-600 lg:bg-gray-100 text-white lg:text-gray-700 rounded-lg text-base lg:text-sm font-medium hover:bg-purple-700 lg:hover:bg-gray-200 transition-colors"
        >
          Filter
        </button>
      </div>
    </div>
  );
};
