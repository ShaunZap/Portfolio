import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import GitHubPanel from "../components/sub-components/GitHubPanel";
import githubSnapshotJson from "../Data/github.json";
import type { GitHubSnapshot } from "../types/github";

vi.mock("react-tooltip", () => ({
  Tooltip: () => null,
}));

const snapshot = githubSnapshotJson as unknown as GitHubSnapshot;

function jsonResponse(payload: unknown): Response {
  return {
    ok: true,
    status: 200,
    json: async () => payload,
  } as unknown as Response;
}

function calendarPayload() {
  return {
    total: Object.fromEntries(
      Object.entries(snapshot.years).map(([year, data]) => [year, data.total])
    ),
    contributions: Object.values(snapshot.years).flatMap((year) => year.days),
  };
}

function stubCalendars() {
  const fetchMock = vi.fn(async () => jsonResponse(calendarPayload()));

  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

/** Let the live refresh's fetch/json/state-update microtasks settle. */
async function flushLiveRefresh() {
  await act(async () => {
    for (let tick = 0; tick < 8; tick += 1) {
      await Promise.resolve();
    }
  });
}

describe("GitHubPanel", () => {
  beforeEach(() => {
    stubCalendars();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("renders the activity stats, heatmap, and featured repositories", async () => {
    render(<GitHubPanel />);
    await flushLiveRefresh();

    expect(screen.getByTestId("github-panel")).toBeInTheDocument();
    expect(screen.getByTestId("github-stat-contributions")).toHaveTextContent(
      "66"
    );
    expect(screen.getByTestId("github-stat-repos")).toHaveTextContent("13");
    expect(screen.getByTestId("github-heatmap")).toBeInTheDocument();
    expect(screen.getAllByTestId("github-repo")).toHaveLength(4);
  });

  it("switches between contribution years", async () => {
    render(<GitHubPanel />);
    await flushLiveRefresh();

    fireEvent.click(screen.getByRole("button", { name: "2025" }));

    expect(screen.getByTestId("github-stat-contributions")).toHaveTextContent(
      "66"
    );
    expect(screen.getByText("48")).toBeInTheDocument();
    expect(screen.getByText(/contributions in 2025/i)).toBeInTheDocument();
  });

  it("renders each featured repo with a language and external link", async () => {
    render(<GitHubPanel />);
    await flushLiveRefresh();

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

  it("replaces the committed snapshot with live calendar totals", async () => {
    const fetchMock = stubCalendars();
    const freshDays = snapshot.years["2026"].days.map((day) =>
      day.date === "2026-11-26"
        ? { ...day, count: day.count + 5, level: 4 as const }
        : day
    );

    fetchMock.mockImplementation(async () =>
      jsonResponse({
        total: { "2025": 48, "2026": 61 },
        contributions: [...snapshot.years["2025"].days, ...freshDays],
      })
    );

    render(<GitHubPanel />);
    await flushLiveRefresh();

    await waitFor(() =>
      expect(screen.getByTestId("github-stat-contributions")).toHaveTextContent(
        "71"
      )
    );
    expect(screen.getByText(/contributions in 2026/i)).toHaveTextContent("61");
  });

  it("keeps the static snapshot when the live API is unavailable", async () => {
    const fetchMock = vi.fn(async () => {
      throw new Error("offline");
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<GitHubPanel />);
    await flushLiveRefresh();

    expect(fetchMock).toHaveBeenCalled();
    expect(screen.getByTestId("github-stat-contributions")).toHaveTextContent(
      "66"
    );
    expect(screen.getByTestId("github-heatmap")).toBeInTheDocument();
  });
});
