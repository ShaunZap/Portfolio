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

vi.mock("../components/sub-components/FlappyBird", () => ({
  __esModule: true,
  default: () => <div data-testid="game-component">FlappyBird</div>,
}));

vi.mock("../components/sub-components/NowSection", () => ({
  __esModule: true,
  default: () => <div data-testid="now-component">Now</div>,
}));

describe("MainContentBody", () => {
  it("renders the GitHub panel, game, sections, and now section", () => {
    render(<MainContentBody />);

    expect(screen.getByTestId("github-component")).toBeInTheDocument();
    expect(screen.getByTestId("game-component")).toBeInTheDocument();
    expect(screen.getByTestId("sections-component")).toBeInTheDocument();
    expect(screen.getByTestId("now-component")).toBeInTheDocument();
  });
});
