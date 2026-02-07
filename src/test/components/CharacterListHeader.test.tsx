import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CharacterListHeader } from "../../features/characters/components/CharacterListHeader";

describe("CharacterListHeader", () => {
  const defaultProps = {
    searchTerm: "",
    onSearchChange: vi.fn(),
    sortOrder: "asc" as const,
    onSortChange: vi.fn(),
    showFilters: false,
    onToggleFilters: vi.fn(),
  };

  it("renders the header with title", () => {
    render(<CharacterListHeader {...defaultProps} />);
    expect(screen.getByText("Rick and Morty list")).toBeInTheDocument();
  });

  it("displays search input with placeholder", () => {
    render(<CharacterListHeader {...defaultProps} />);
    expect(
      screen.getByPlaceholderText("Search or filter results")
    ).toBeInTheDocument();
  });

  it("calls onSearchChange when typing in search input", () => {
    const onSearchChange = vi.fn();
    render(<CharacterListHeader {...defaultProps} onSearchChange={onSearchChange} />);

    const input = screen.getByPlaceholderText("Search or filter results");
    fireEvent.change(input, { target: { value: "Rick" } });

    expect(onSearchChange).toHaveBeenCalledWith("Rick");
  });

  it("displays current search term", () => {
    render(<CharacterListHeader {...defaultProps} searchTerm="Morty" />);
    const input = screen.getByPlaceholderText(
      "Search or filter results"
    ) as HTMLInputElement;
    expect(input.value).toBe("Morty");
  });

  it("renders sort dropdown with correct value", () => {
    render(<CharacterListHeader {...defaultProps} sortOrder="asc" />);
    const select = screen.getByRole("combobox");
    expect(select).toHaveValue("asc");
  });

  it("calls onSortChange when sort option changes", () => {
    const onSortChange = vi.fn();
    render(<CharacterListHeader {...defaultProps} onSortChange={onSortChange} />);

    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "desc" } });

    expect(onSortChange).toHaveBeenCalledWith("desc");
  });

  it("displays both sort options", () => {
    render(<CharacterListHeader {...defaultProps} />);
    expect(screen.getByText("Name (A-Z)")).toBeInTheDocument();
    expect(screen.getByText("Name (Z-A)")).toBeInTheDocument();
  });

  it("calls onToggleFilters when filter button is clicked", () => {
    const onToggleFilters = vi.fn();
    render(
      <CharacterListHeader {...defaultProps} onToggleFilters={onToggleFilters} />
    );

    const filterButton = screen.getByRole("button");
    fireEvent.click(filterButton);

    expect(onToggleFilters).toHaveBeenCalled();
  });

  it("renders search icon", () => {
    const { container } = render(<CharacterListHeader {...defaultProps} />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
