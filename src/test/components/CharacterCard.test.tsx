import { fireEvent, render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { CharacterCard } from "../../features/characters/components/CharacterCard";
import { FavoritesProvider } from "../../features/favorites/context/FavoritesContext";
import { Character } from "../../shared/types/character";

const mockCharacter: Character = {
  id: "1",
  name: "Rick Sanchez",
  status: "Alive",
  species: "Human",
  type: "",
  gender: "Male",
  origin: { name: "Earth (C-137)" },
  location: { name: "Citadel of Ricks" },
  image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
  episode: [],
  created: "2017-11-04T18:48:46.250Z",
};

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <FavoritesProvider>{component}</FavoritesProvider>
    </BrowserRouter>,
  );
};

describe("CharacterCard", () => {
  it("renders character information correctly", () => {
    renderWithProviders(<CharacterCard character={mockCharacter} />);

    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.getByText("Human")).toBeInTheDocument();
    expect(screen.getByText("Male")).toBeInTheDocument();
    expect(screen.getByText("Alive")).toBeInTheDocument();
  });

  it("displays character image", () => {
    renderWithProviders(<CharacterCard character={mockCharacter} />);

    const image = screen.getByAltText("Rick Sanchez");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", mockCharacter.image);
  });

  it("toggles favorite when heart button is clicked", () => {
    renderWithProviders(<CharacterCard character={mockCharacter} />);

    const favoriteButton = screen.getAllByRole("button")[0];
    fireEvent.click(favoriteButton);

    expect(favoriteButton).toHaveClass("bg-red-500");
  });

  it("calls onDelete when delete button is clicked", () => {
    const onDelete = vi.fn();
    renderWithProviders(
      <CharacterCard character={mockCharacter} onDelete={onDelete} />,
    );

    const deleteButton = screen.getAllByRole("button")[1];
    fireEvent.click(deleteButton);

    expect(onDelete).toHaveBeenCalled();
  });

  it("shows correct status color for alive character", () => {
    renderWithProviders(<CharacterCard character={mockCharacter} />);

    const statusIndicator = screen.getByText("Alive").previousElementSibling;
    expect(statusIndicator).toHaveClass("bg-green-500");
  });

  it("shows correct status color for dead character", () => {
    const deadCharacter = { ...mockCharacter, status: "Dead" as const };
    renderWithProviders(<CharacterCard character={deadCharacter} />);

    const statusIndicator = screen.getByText("Dead").previousElementSibling;
    expect(statusIndicator).toHaveClass("bg-red-500");
  });
});
