import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FiltersModal } from "../../features/characters/components/FiltersModal";

describe("FiltersModal", () => {
  const defaultProps = {
    showFilters: true,
    onClose: vi.fn(),
    characterFilter: "all" as const,
    onCharacterFilterChange: vi.fn(),
    statusFilter: "",
    onStatusFilterChange: vi.fn(),
    speciesFilter: "",
    onSpeciesFilterChange: vi.fn(),
    genderFilter: "",
    onGenderFilterChange: vi.fn(),
  };

  it("renders nothing when showFilters is false", () => {
    const { container } = render(
      <FiltersModal {...defaultProps} showFilters={false} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders filter modal when showFilters is true", () => {
    render(<FiltersModal {...defaultProps} />);
    expect(screen.getByText("Character")).toBeInTheDocument();
  });

  it("displays all character filter options", () => {
    render(<FiltersModal {...defaultProps} />);
    expect(screen.getByRole("button", { name: "All" })).toBeInTheDocument();
    expect(screen.getByText("Starred")).toBeInTheDocument();
    expect(screen.getByText("Others")).toBeInTheDocument();
  });

  it("calls onCharacterFilterChange when All button is clicked", () => {
    const onCharacterFilterChange = vi.fn();
    render(
      <FiltersModal
        {...defaultProps}
        onCharacterFilterChange={onCharacterFilterChange}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(onCharacterFilterChange).toHaveBeenCalledWith("all");
  });

  it("calls onCharacterFilterChange when Starred button is clicked", () => {
    const onCharacterFilterChange = vi.fn();
    render(
      <FiltersModal
        {...defaultProps}
        onCharacterFilterChange={onCharacterFilterChange}
      />,
    );

    fireEvent.click(screen.getByText("Starred"));
    expect(onCharacterFilterChange).toHaveBeenCalledWith("starred");
  });

  it("calls onCharacterFilterChange when Others button is clicked", () => {
    const onCharacterFilterChange = vi.fn();
    render(
      <FiltersModal
        {...defaultProps}
        onCharacterFilterChange={onCharacterFilterChange}
      />,
    );

    fireEvent.click(screen.getByText("Others"));
    expect(onCharacterFilterChange).toHaveBeenCalledWith("others");
  });

  it("highlights selected character filter", () => {
    render(<FiltersModal {...defaultProps} characterFilter="starred" />);
    const starredButton = screen.getByText("Starred");
    expect(starredButton).toHaveClass("bg-purple-100");
  });

  it("renders status filter dropdown", () => {
    render(<FiltersModal {...defaultProps} />);
    expect(screen.getByText("Status")).toBeInTheDocument();
    const selects = screen.getAllByRole("combobox");
    expect(selects.length).toBeGreaterThan(0);
  });

  it("calls onStatusFilterChange when status changes", () => {
    const onStatusFilterChange = vi.fn();
    render(
      <FiltersModal
        {...defaultProps}
        onStatusFilterChange={onStatusFilterChange}
      />,
    );

    const selects = screen.getAllByRole("combobox");
    fireEvent.change(selects[0], { target: { value: "alive" } });
    expect(onStatusFilterChange).toHaveBeenCalledWith("alive");
  });

  it("renders species filter dropdown", () => {
    render(<FiltersModal {...defaultProps} />);
    expect(screen.getByText("Species")).toBeInTheDocument();
  });

  it("calls onSpeciesFilterChange when species changes", () => {
    const onSpeciesFilterChange = vi.fn();
    render(
      <FiltersModal
        {...defaultProps}
        onSpeciesFilterChange={onSpeciesFilterChange}
      />,
    );

    const selects = screen.getAllByRole("combobox");
    fireEvent.change(selects[1], { target: { value: "Human" } });
    expect(onSpeciesFilterChange).toHaveBeenCalledWith("Human");
  });

  it("renders gender filter dropdown", () => {
    render(<FiltersModal {...defaultProps} />);
    expect(screen.getByText("Gender")).toBeInTheDocument();
  });

  it("calls onGenderFilterChange when gender changes", () => {
    const onGenderFilterChange = vi.fn();
    render(
      <FiltersModal
        {...defaultProps}
        onGenderFilterChange={onGenderFilterChange}
      />,
    );

    const selects = screen.getAllByRole("combobox");
    fireEvent.change(selects[2], { target: { value: "male" } });
    expect(onGenderFilterChange).toHaveBeenCalledWith("male");
  });

  it("calls onClose when Filter button is clicked", () => {
    const onClose = vi.fn();
    render(<FiltersModal {...defaultProps} onClose={onClose} />);

    fireEvent.click(screen.getByText("Filter"));
    expect(onClose).toHaveBeenCalled();
  });

  it("displays species options", () => {
    render(<FiltersModal {...defaultProps} />);
    expect(screen.getByText("Human")).toBeInTheDocument();
    expect(screen.getByText("Alien")).toBeInTheDocument();
  });

  it("displays gender options", () => {
    render(<FiltersModal {...defaultProps} />);
    expect(screen.getByText("Male")).toBeInTheDocument();
    expect(screen.getByText("Female")).toBeInTheDocument();
  });
});
