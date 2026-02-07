import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { CommentSection } from "../../features/comments/components/CommentSection";

describe("CommentSection", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders comment section with title", () => {
    render(<CommentSection characterId="1" />);

    expect(screen.getByText(/Comments/)).toBeInTheDocument();
  });

  it("shows empty state when no comments", () => {
    render(<CommentSection characterId="1" />);

    expect(
      screen.getByText("No comments yet. Be the first to comment!"),
    ).toBeInTheDocument();
  });

  it("allows adding a new comment", async () => {
    render(<CommentSection characterId="1" />);

    const input = screen.getByPlaceholderText("Add a comment...");
    const submitButton = screen.getByRole("button", { name: /send/i });

    fireEvent.change(input, { target: { value: "Great character!" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Great character!")).toBeInTheDocument();
    });
  });

  it("clears input after submitting comment", async () => {
    render(<CommentSection characterId="1" />);

    const input = screen.getByPlaceholderText(
      "Add a comment...",
    ) as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /send/i });

    fireEvent.change(input, { target: { value: "Test comment" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(input.value).toBe("");
    });
  });

  it("disables submit button when input is empty", () => {
    render(<CommentSection characterId="1" />);

    const submitButton = screen.getByRole("button", { name: /send/i });
    expect(submitButton).toBeDisabled();
  });

  it("enables submit button when input has text", () => {
    render(<CommentSection characterId="1" />);

    const input = screen.getByPlaceholderText("Add a comment...");
    const submitButton = screen.getByRole("button", { name: /send/i });

    fireEvent.change(input, { target: { value: "Some text" } });
    expect(submitButton).not.toBeDisabled();
  });

  it("displays multiple comments", async () => {
    render(<CommentSection characterId="1" />);

    const input = screen.getByPlaceholderText("Add a comment...");
    const submitButton = screen.getByRole("button", { name: /send/i });

    fireEvent.change(input, { target: { value: "First comment" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("First comment")).toBeInTheDocument();
    });

    fireEvent.change(input, { target: { value: "Second comment" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Second comment")).toBeInTheDocument();
    });

    expect(screen.getByText("First comment")).toBeInTheDocument();
  });

  it("shows comment count", async () => {
    render(<CommentSection characterId="1" />);

    expect(screen.getByText("Comments (0)")).toBeInTheDocument();

    const input = screen.getByPlaceholderText("Add a comment...");
    const submitButton = screen.getByRole("button", { name: /send/i });

    fireEvent.change(input, { target: { value: "New comment" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Comments (1)")).toBeInTheDocument();
    });
  });
});
