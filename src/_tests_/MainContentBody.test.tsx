import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import MainContentBody from "../components/MainContentBody";

vi.mock("../components/Sections", () => ({
  __esModule: true,
  default: () => <div data-testid="sections-component">Sections</div>,
}));

vi.mock("../components/sub-components/GitHubPanel", () => ({
  __esModule: true,
  default: () => <div data-testid="github-component">GitHub</div>,
}));

vi.mock("../components/sub-components/ChopperGame", () => ({
  __esModule: true,
  default: () => <div data-testid="game-component">ChopperGame</div>,
}));

vi.mock("../components/sub-components/MusicPlayer", () => ({
  __esModule: true,
  default: () => <div data-testid="music-component">Music</div>,
}));

describe("MainContentBody", () => {
  it("renders the GitHub panel, game, sections, and music player", () => {
    render(<MainContentBody />);

    expect(screen.getByTestId("github-component")).toBeInTheDocument();
    expect(screen.getByTestId("game-component")).toBeInTheDocument();
    expect(screen.getByTestId("sections-component")).toBeInTheDocument();
    expect(screen.getByTestId("music-component")).toBeInTheDocument();
  });
});
