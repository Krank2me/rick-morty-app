import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CharacterListItem } from "../../features/characters/components/CharacterListItem";
import { Character } from "../../shared/types/character";

describe("CharacterListItem", () => {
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

  const defaultProps = {
    character: mockCharacter,
    isSelected: false,
    isFavorite: false,
    onClick: vi.fn(),
    onToggleFavorite: vi.fn(),
    onToggleDelete: vi.fn(),
  };

  it("renders character name", () => {
    render(<CharacterListItem {...defaultProps} />);
    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
  });

  it("renders character species", () => {
    render(<CharacterListItem {...defaultProps} />);
    expect(screen.getByText("Human")).toBeInTheDocument();
  });

  it("displays character image", () => {
    render(<CharacterListItem {...defaultProps} />);
    const image = screen.getByAltText("Rick Sanchez");
    expect(image).toHaveAttribute("src", mockCharacter.image);
  });

  it("calls onClick when item is clicked", () => {
    const onClick = vi.fn();
    render(<CharacterListItem {...defaultProps} onClick={onClick} />);

    const buttons = screen.getAllByRole("button");
    const mainButton = buttons[0]; // El botón principal del item
    fireEvent.click(mainButton);

    expect(onClick).toHaveBeenCalled();
  });

  it("calls onToggleFavorite when heart icon is clicked", () => {
    const onToggleFavorite = vi.fn();
    render(
      <CharacterListItem
        {...defaultProps}
        onToggleFavorite={onToggleFavorite}
      />,
    );

    const buttons = screen.getAllByRole("button");
    const favoriteButton = buttons[1];
    fireEvent.click(favoriteButton);

    expect(onToggleFavorite).toHaveBeenCalled();
  });

  it("calls onToggleDelete when trash icon is clicked", () => {
    const onToggleDelete = vi.fn();
    render(
      <CharacterListItem {...defaultProps} onToggleDelete={onToggleDelete} />,
    );

    const buttons = screen.getAllByRole("button");
    const deleteButton = buttons[2];
    fireEvent.click(deleteButton);

    expect(onToggleDelete).toHaveBeenCalled();
  });

  it("shows filled heart when character is favorite", () => {
    render(<CharacterListItem {...defaultProps} isFavorite={true} />);
    const buttons = screen.getAllByRole("button");
    const favoriteButton = buttons[1];
    expect(favoriteButton).toHaveClass("text-green-500");
  });

  it("shows empty heart when character is not favorite", () => {
    render(<CharacterListItem {...defaultProps} isFavorite={false} />);
    const buttons = screen.getAllByRole("button");
    const favoriteButton = buttons[1];
    expect(favoriteButton).toHaveClass("text-gray-300");
  });

  it("applies selected styles when isSelected is true", () => {
    render(<CharacterListItem {...defaultProps} isSelected={true} />);
    const buttons = screen.getAllByRole("button");
    const mainButton = buttons[0]; // El botón principal del item
    expect(mainButton.className).toContain("bg-gray-100");
  });

  it("stops event propagation when favorite button is clicked", () => {
    const onClick = vi.fn();
    const onToggleFavorite = vi.fn();
    render(
      <CharacterListItem
        {...defaultProps}
        onClick={onClick}
        onToggleFavorite={onToggleFavorite}
      />,
    );

    const buttons = screen.getAllByRole("button");
    const favoriteButton = buttons[1];
    fireEvent.click(favoriteButton);

    expect(onToggleFavorite).toHaveBeenCalled();
    expect(onClick).not.toHaveBeenCalled();
  });
});
