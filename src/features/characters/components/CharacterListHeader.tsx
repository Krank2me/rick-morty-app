import { Search, SlidersHorizontal } from "lucide-react";

interface CharacterListHeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortOrder: "asc" | "desc";
  onSortChange: (value: "asc" | "desc") => void;
  showFilters: boolean;
  onToggleFilters: () => void;
}

export const CharacterListHeader = ({
  searchTerm,
  onSearchChange,
  sortOrder,
  onSortChange,
  onToggleFilters,
}: CharacterListHeaderProps) => {
  return (
    <div className="p-4 lg:p-6 border-b border-gray-200">
      <h1 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3 lg:mb-4">
        Rick and Morty list
      </h1>

      <div className="relative mb-3">
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="text"
          placeholder="Search or filter results"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
        />
        <button
          onClick={onToggleFilters}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-600 hover:text-purple-700"
        >
          <SlidersHorizontal size={20} />
        </button>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">Sort by:</span>
        <select
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value as "asc" | "desc")}
          className="py-1 px-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        >
          <option value="asc">Name (A-Z)</option>
          <option value="desc">Name (Z-A)</option>
        </select>
      </div>
    </div>
  );
};
