import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmptyFavorites } from "../../features/favorites/components/EmptyFavorites";

describe("EmptyFavorites", () => {
  it("renders the empty state message", () => {
    render(<EmptyFavorites />);
    expect(screen.getByText("No favorites yet")).toBeInTheDocument();
  });

  it("renders the instruction text", () => {
    render(<EmptyFavorites />);
    expect(
      screen.getByText(
        "Start adding characters to your favorites by clicking the heart icon"
      )
    ).toBeInTheDocument();
  });

  it("renders heart icon", () => {
    const { container } = render(<EmptyFavorites />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("heart icon has correct size", () => {
    const { container } = render(<EmptyFavorites />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "64");
    expect(svg).toHaveAttribute("height", "64");
  });

  it("renders with proper styling", () => {
    const { container } = render(<EmptyFavorites />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass("text-center");
    expect(wrapper).toHaveClass("py-12");
  });
});
