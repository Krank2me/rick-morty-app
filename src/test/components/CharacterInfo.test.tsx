import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CharacterInfo } from "../../features/character-detail/components/CharacterInfo";
import { Character } from "../../shared/types/character";

describe("CharacterInfo", () => {
  const mockCharacter: Character = {
    id: "1",
    name: "Rick Sanchez",
    status: "Alive",
    species: "Human",
    type: "Genius Scientist",
    gender: "Male",
    origin: { name: "Earth (C-137)", dimension: "Dimension C-137" },
    location: { name: "Citadel of Ricks", dimension: "Unknown" },
    image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
    episode: [],
    created: "2017-11-04T18:48:46.250Z",
  };

  const getStatusColor = vi.fn((status: string) => {
    switch (status) {
      case "Alive":
        return "bg-green-500";
      case "Dead":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  });

  it("renders character status", () => {
    render(
      <CharacterInfo character={mockCharacter} getStatusColor={getStatusColor} />
    );
    expect(screen.getByText("Alive")).toBeInTheDocument();
  });

  it("calls getStatusColor with character status", () => {
    render(
      <CharacterInfo character={mockCharacter} getStatusColor={getStatusColor} />
    );
    expect(getStatusColor).toHaveBeenCalledWith("Alive");
  });

  it("renders character species", () => {
    render(
      <CharacterInfo character={mockCharacter} getStatusColor={getStatusColor} />
    );
    expect(screen.getByText("Species")).toBeInTheDocument();
    expect(screen.getByText("Human")).toBeInTheDocument();
  });

  it("renders character type when present", () => {
    render(
      <CharacterInfo character={mockCharacter} getStatusColor={getStatusColor} />
    );
    expect(screen.getByText("Type")).toBeInTheDocument();
    expect(screen.getByText("Genius Scientist")).toBeInTheDocument();
  });

  it("does not render type section when type is empty", () => {
    const characterWithoutType = { ...mockCharacter, type: "" };
    render(
      <CharacterInfo
        character={characterWithoutType}
        getStatusColor={getStatusColor}
      />
    );
    expect(screen.queryByText("Type")).not.toBeInTheDocument();
  });

  it("renders character gender", () => {
    render(
      <CharacterInfo character={mockCharacter} getStatusColor={getStatusColor} />
    );
    expect(screen.getByText("Gender")).toBeInTheDocument();
    expect(screen.getByText("Male")).toBeInTheDocument();
  });

  it("renders character origin", () => {
    render(
      <CharacterInfo character={mockCharacter} getStatusColor={getStatusColor} />
    );
    expect(screen.getByText("Origin")).toBeInTheDocument();
    expect(screen.getByText("Earth (C-137)")).toBeInTheDocument();
  });

  it("renders origin dimension when present", () => {
    render(
      <CharacterInfo character={mockCharacter} getStatusColor={getStatusColor} />
    );
    expect(screen.getByText("Dimension C-137")).toBeInTheDocument();
  });

  it("renders character location", () => {
    render(
      <CharacterInfo character={mockCharacter} getStatusColor={getStatusColor} />
    );
    expect(screen.getByText("Location")).toBeInTheDocument();
    expect(screen.getByText("Citadel of Ricks")).toBeInTheDocument();
  });

  it("renders location dimension when present", () => {
    render(
      <CharacterInfo character={mockCharacter} getStatusColor={getStatusColor} />
    );
    expect(screen.getByText("Unknown")).toBeInTheDocument();
  });

  it("renders all section headers", () => {
    render(
      <CharacterInfo character={mockCharacter} getStatusColor={getStatusColor} />
    );
    expect(screen.getByText("Species")).toBeInTheDocument();
    expect(screen.getByText("Gender")).toBeInTheDocument();
    expect(screen.getByText("Origin")).toBeInTheDocument();
    expect(screen.getByText("Location")).toBeInTheDocument();
  });
});
