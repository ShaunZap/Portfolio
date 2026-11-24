import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import GitHubPanel from "../components/sub-components/GitHubPanel";

describe("GitHubPanel", () => {
  it("renders the activity stats, heatmap, and featured repositories", () => {
    render(<GitHubPanel />);

    expect(screen.getByTestId("github-panel")).toBeInTheDocument();
    expect(screen.getByTestId("github-stat-contributions")).toHaveTextContent(
      "66"
    );
    expect(screen.getByTestId("github-stat-repos")).toHaveTextContent("13");
    expect(screen.getByTestId("github-heatmap")).toBeInTheDocument();
    expect(screen.getAllByTestId("github-repo")).toHaveLength(4);
  });

  it("switches between contribution years", () => {
    render(<GitHubPanel />);

    fireEvent.click(screen.getByRole("button", { name: "2025" }));

    expect(screen.getByTestId("github-stat-contributions")).toHaveTextContent(
      "66"
    );
    expect(screen.getByText("48")).toBeInTheDocument();
    expect(screen.getByText(/contributions in 2025/i)).toBeInTheDocument();
  });

  it("renders each featured repo with a language and external link", () => {
    render(<GitHubPanel />);

    const repos = screen.getAllByTestId("github-repo");
    const blueprint = repos.find((repo) =>
      within(repo).queryByText("Blueprint")
    );

    expect(blueprint).toBeDefined();
    expect(blueprint).toHaveAttribute(
      "href",
      "https://github.com/shaun-j-barreto/blueprint"
    );
    expect(within(blueprint as HTMLElement).getByText("TypeScript")).toBeInTheDocument();
  });
});
