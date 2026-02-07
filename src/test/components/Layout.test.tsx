import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Outlet } from "react-router-dom";
import { Layout } from "../../shared/components/Layout";

vi.mock("react-router-dom", () => ({
  Outlet: () => <div data-testid="outlet">Outlet Content</div>,
}));

describe("Layout", () => {
  it("renders the Layout component", () => {
    render(<Layout />);
    const layout = screen.getByTestId("outlet").parentElement;
    expect(layout).toBeInTheDocument();
  });

  it("renders Outlet component", () => {
    render(<Layout />);
    expect(screen.getByTestId("outlet")).toBeInTheDocument();
  });

  it("has correct background styling", () => {
    const { container } = render(<Layout />);
    const wrapper = container.firstChild;
    expect(wrapper).toHaveClass("min-h-screen");
    expect(wrapper).toHaveClass("bg-gray-50");
  });

  it("renders children through Outlet", () => {
    render(<Layout />);
    expect(screen.getByText("Outlet Content")).toBeInTheDocument();
  });
});
