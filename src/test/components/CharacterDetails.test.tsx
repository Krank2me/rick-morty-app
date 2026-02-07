import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CharacterDetails } from "../../shared/components/CharacterDetails";
import { Character, Comment } from "../../shared/types/character";

describe("CharacterDetails", () => {
  const mockCharacter: Character = {
    id: "1",
    name: "Rick Sanchez",
    status: "Alive",
    species: "Human",
    type: "Genius",
    gender: "Male",
    origin: { name: "Earth (C-137)" },
    location: { name: "Citadel of Ricks" },
    image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
    episode: [],
    created: "2017-11-04T18:48:46.250Z",
  };

  const mockComments: Comment[] = [
    {
      id: "1",
      text: "Great character!",
      timestamp: "2024-01-01T10:00:00.000Z",
    },
  ];

  const formatDate = vi.fn((timestamp: string) => "Jan 1, 2024");

  const defaultProps = {
    character: mockCharacter,
    comments: mockComments,
    newComment: "",
    onCommentChange: vi.fn(),
    onAddComment: vi.fn(),
    formatDate,
  };

  it("renders character name", () => {
    render(<CharacterDetails {...defaultProps} />);
    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
  });

  it("renders character image", () => {
    render(<CharacterDetails {...defaultProps} />);
    const image = screen.getByAltText("Rick Sanchez");
    expect(image).toHaveAttribute("src", mockCharacter.image);
  });

  it("renders character species", () => {
    render(<CharacterDetails {...defaultProps} />);
    expect(screen.getByText("Specie")).toBeInTheDocument();
    expect(screen.getByText("Human")).toBeInTheDocument();
  });

  it("renders character status", () => {
    render(<CharacterDetails {...defaultProps} />);
    expect(screen.getByText("Status")).toBeInTheDocument();
    expect(screen.getByText("Alive")).toBeInTheDocument();
  });

  it("renders character occupation", () => {
    render(<CharacterDetails {...defaultProps} />);
    expect(screen.getByText("Occupation")).toBeInTheDocument();
    expect(screen.getByText("Genius")).toBeInTheDocument();
  });

  it("renders Unknown when type is empty", () => {
    const characterWithoutType = { ...mockCharacter, type: "" };
    render(<CharacterDetails {...defaultProps} character={characterWithoutType} />);
    expect(screen.getByText("Unknown")).toBeInTheDocument();
  });

  it("shows status indicator for alive character", () => {
    render(<CharacterDetails {...defaultProps} />);
    const { container } = render(<CharacterDetails {...defaultProps} />);
    const statusIndicator = container.querySelector(".bg-green-500");
    expect(statusIndicator).toBeInTheDocument();
  });

  it("renders comments section", () => {
    render(<CharacterDetails {...defaultProps} />);
    expect(screen.getByText(/Comments/)).toBeInTheDocument();
  });

  it("displays comment count", () => {
    render(<CharacterDetails {...defaultProps} />);
    expect(screen.getByText("Comments (1)")).toBeInTheDocument();
  });

  it("renders existing comments", () => {
    render(<CharacterDetails {...defaultProps} />);
    expect(screen.getByText("Great character!")).toBeInTheDocument();
  });

  it("renders comment input", () => {
    render(<CharacterDetails {...defaultProps} />);
    expect(screen.getByPlaceholderText("Add a comment...")).toBeInTheDocument();
  });

  it("calls onCommentChange when typing", () => {
    const onCommentChange = vi.fn();
    render(
      <CharacterDetails {...defaultProps} onCommentChange={onCommentChange} />
    );

    const input = screen.getByPlaceholderText("Add a comment...");
    fireEvent.change(input, { target: { value: "New comment" } });

    expect(onCommentChange).toHaveBeenCalledWith("New comment");
  });

  it("calls onAddComment when Send button is clicked", () => {
    const onAddComment = vi.fn();
    render(<CharacterDetails {...defaultProps} onAddComment={onAddComment} />);

    fireEvent.click(screen.getByText("Send"));
    expect(onAddComment).toHaveBeenCalled();
  });

  it("calls onAddComment when Enter key is pressed", () => {
    const onAddComment = vi.fn();
    render(<CharacterDetails {...defaultProps} onAddComment={onAddComment} />);

    const input = screen.getByPlaceholderText("Add a comment...");
    fireEvent.keyPress(input, { key: "Enter", code: "Enter", charCode: 13 });

    expect(onAddComment).toHaveBeenCalled();
  });

  it("shows empty state when no comments", () => {
    render(<CharacterDetails {...defaultProps} comments={[]} />);
    expect(
      screen.getByText("No comments yet. Be the first to comment!")
    ).toBeInTheDocument();
  });

  it("shows placeholder when no character selected", () => {
    render(<CharacterDetails {...defaultProps} character={null} />);
    expect(
      screen.getByText("Select a character to view details")
    ).toBeInTheDocument();
  });

  it("calls formatDate for comment timestamps", () => {
    render(<CharacterDetails {...defaultProps} />);
    expect(formatDate).toHaveBeenCalledWith(mockComments[0].timestamp);
  });
});
