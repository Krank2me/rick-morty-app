import { useState } from "react";

export const useCharacterFilters = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [characterFilter, setCharacterFilter] = useState<"all" | "starred" | "others">("all");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [speciesFilter, setSpeciesFilter] = useState<string>("");
  const [genderFilter, setGenderFilter] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  return {
    searchTerm,
    setSearchTerm,
    showFilters,
    setShowFilters,
    characterFilter,
    setCharacterFilter,
    statusFilter,
    setStatusFilter,
    speciesFilter,
    setSpeciesFilter,
    genderFilter,
    setGenderFilter,
    sortOrder,
    setSortOrder,
  };
};
