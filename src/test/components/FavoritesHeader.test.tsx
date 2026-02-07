import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FavoritesHeader } from "../../features/favorites/components/FavoritesHeader";

describe("FavoritesHeader", () => {
  it("renders the header title", () => {
    render(<FavoritesHeader />);
    expect(screen.getByText("Favorite Characters")).toBeInTheDocument();
  });

  it("renders the description text", () => {
    render(<FavoritesHeader />);
    expect(
      screen.getByText("Your collection of favorite Rick and Morty characters")
    ).toBeInTheDocument();
  });

  it("renders heart icon", () => {
    const { container } = render(<FavoritesHeader />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("heart icon has correct styling", () => {
    const { container } = render(<FavoritesHeader />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("text-red-500");
  });

  it("renders as a section with proper spacing", () => {
    const { container } = render(<FavoritesHeader />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass("mb-6");
  });
});
