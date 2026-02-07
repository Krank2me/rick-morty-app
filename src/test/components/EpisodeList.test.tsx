import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EpisodeList } from "../../features/character-detail/components/EpisodeList";

describe("EpisodeList", () => {
  const mockEpisodes = [
    { id: "1", name: "Pilot", episode: "S01E01" },
    { id: "2", name: "Lawnmower Dog", episode: "S01E02" },
    { id: "3", name: "Anatomy Park", episode: "S01E03" },
  ];

  it("renders episode list with title", () => {
    render(<EpisodeList episodes={mockEpisodes} />);
    expect(screen.getByText(/Episodes/)).toBeInTheDocument();
  });

  it("displays episode count", () => {
    render(<EpisodeList episodes={mockEpisodes} />);
    expect(screen.getByText("(3)")).toBeInTheDocument();
  });

  it("renders all episode names", () => {
    render(<EpisodeList episodes={mockEpisodes} />);
    expect(screen.getByText("Pilot")).toBeInTheDocument();
    expect(screen.getByText("Lawnmower Dog")).toBeInTheDocument();
    expect(screen.getByText("Anatomy Park")).toBeInTheDocument();
  });

  it("renders all episode codes", () => {
    render(<EpisodeList episodes={mockEpisodes} />);
    expect(screen.getByText("S01E01")).toBeInTheDocument();
    expect(screen.getByText("S01E02")).toBeInTheDocument();
    expect(screen.getByText("S01E03")).toBeInTheDocument();
  });

  it("returns null when episodes array is empty", () => {
    const { container } = render(<EpisodeList episodes={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("returns null when episodes is undefined", () => {
    const { container } = render(<EpisodeList episodes={undefined as any} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders single episode correctly", () => {
    const singleEpisode = [{ id: "1", name: "Pilot", episode: "S01E01" }];
    render(<EpisodeList episodes={singleEpisode} />);
    expect(screen.getByText("(1)")).toBeInTheDocument();
    expect(screen.getByText("Pilot")).toBeInTheDocument();
  });

  it("renders episodes in scrollable container", () => {
    const { container } = render(<EpisodeList episodes={mockEpisodes} />);
    const scrollContainer = container.querySelector(".overflow-y-auto");
    expect(scrollContainer).toBeInTheDocument();
  });
});
