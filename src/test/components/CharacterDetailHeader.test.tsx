import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CharacterDetailHeader } from "../../features/character-detail/components/CharacterDetailHeader";

describe("CharacterDetailHeader", () => {
  const defaultProps = {
    characterName: "Rick Sanchez",
    characterId: "1",
    isFavorite: false,
    isDeleted: false,
    onBack: vi.fn(),
    onToggleFavorite: vi.fn(),
    onToggleDelete: vi.fn(),
  };

  it("renders character name", () => {
    render(<CharacterDetailHeader {...defaultProps} />);
    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
  });

  it("renders back button with text", () => {
    render(<CharacterDetailHeader {...defaultProps} />);
    expect(screen.getByText("Back to Characters")).toBeInTheDocument();
  });

  it("calls onBack when back button is clicked", () => {
    const onBack = vi.fn();
    render(<CharacterDetailHeader {...defaultProps} onBack={onBack} />);

    fireEvent.click(screen.getByText("Back to Characters"));
    expect(onBack).toHaveBeenCalled();
  });

  it("renders favorite button", () => {
    render(<CharacterDetailHeader {...defaultProps} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBeGreaterThanOrEqual(3);
  });

  it("calls onToggleFavorite when favorite button is clicked", () => {
    const onToggleFavorite = vi.fn();
    render(
      <CharacterDetailHeader
        {...defaultProps}
        onToggleFavorite={onToggleFavorite}
      />
    );

    const buttons = screen.getAllByRole("button");
    const favoriteButton = buttons[1];
    fireEvent.click(favoriteButton);

    expect(onToggleFavorite).toHaveBeenCalled();
  });

  it("shows filled heart when character is favorite", () => {
    render(<CharacterDetailHeader {...defaultProps} isFavorite={true} />);
    const buttons = screen.getAllByRole("button");
    const favoriteButton = buttons[1];
    expect(favoriteButton).toHaveClass("bg-red-500");
  });

  it("shows empty heart when character is not favorite", () => {
    render(<CharacterDetailHeader {...defaultProps} isFavorite={false} />);
    const buttons = screen.getAllByRole("button");
    const favoriteButton = buttons[1];
    expect(favoriteButton).toHaveClass("bg-gray-200");
  });

  it("calls onToggleDelete when delete button is clicked", () => {
    const onToggleDelete = vi.fn();
    render(
      <CharacterDetailHeader {...defaultProps} onToggleDelete={onToggleDelete} />
    );

    const buttons = screen.getAllByRole("button");
    const deleteButton = buttons[2];
    fireEvent.click(deleteButton);

    expect(onToggleDelete).toHaveBeenCalled();
  });

  it("shows restore icon when character is deleted", () => {
    render(<CharacterDetailHeader {...defaultProps} isDeleted={true} />);
    const buttons = screen.getAllByRole("button");
    const deleteButton = buttons[2];
    expect(deleteButton).toHaveClass("bg-green-500");
  });

  it("shows trash icon when character is not deleted", () => {
    render(<CharacterDetailHeader {...defaultProps} isDeleted={false} />);
    const buttons = screen.getAllByRole("button");
    const deleteButton = buttons[2];
    expect(deleteButton).toHaveClass("bg-gray-200");
  });
});
