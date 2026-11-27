import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Github, LockKeyhole } from "lucide-react";
import githubSnapshotJson from "../../Data/github.json";
import { githubFallback } from "../../Data/githubFallback";
import { featuredRepos, GITHUB_PROFILE_URL } from "../../Data/githubConfig";
import { fetchLiveCalendars } from "../../Data/githubLive";
import type { GitHubSnapshot } from "../../types/github";
import GitHubHeatmap from "./GitHubHeatmap";
import "../../styles/GitHubPanel.css";

function timeAgo(value: string) {
  if (!value) return "recently";

  const timestamp = new Date(value).getTime();
  if (Number.isNaN(timestamp)) return "recently";

  const seconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  const units: [number, string][] = [
    [60, "s"],
    [60, "m"],
    [24, "h"],
    [30, "d"],
    [12, "mo"],
    [Number.POSITIVE_INFINITY, "y"],
  ];

  let amount = seconds;
  let unit = "s";

  for (const [limit, nextUnit] of units) {
    if (amount < limit) {
      unit = nextUnit;
      break;
    }
    amount = Math.floor(amount / limit);
    unit = nextUnit;
  }

  if (unit === "s" && amount < 10) return "just now";
  return `${amount}${unit} ago`;
}

const staticSnapshot = (() => {
  const candidate = githubSnapshotJson as unknown as GitHubSnapshot;
  return candidate?.user && candidate?.last12Months
    ? candidate
    : githubFallback;
})();

const GitHubPanel = () => {
  const [snapshot, setSnapshot] = useState<GitHubSnapshot>(staticSnapshot);

  useEffect(() => {
    const controller = new AbortController();

    fetchLiveCalendars(Object.keys(staticSnapshot.years), controller.signal)
      .then((live) => {
        if (!live || controller.signal.aborted) return;

        setSnapshot((current) => {
          const years = { ...current.years };

          Object.entries(live.years).forEach(([year, data]) => {
            if (data) years[year] = data;
          });

          return {
            ...current,
            last12Months: live.last12Months ?? current.last12Months,
            years,
            updatedAt: new Date().toISOString(),
          };
        });
      })
      .catch(() => {
        // Keep the committed snapshot when the calendar API is unreachable.
      });

    return () => controller.abort();
  }, []);

  const yearKeys = useMemo(
    () => Object.keys(snapshot.years).sort((a, b) => b.localeCompare(a)),
    [snapshot.years]
  );
  const [selectedYear, setSelectedYear] = useState(
    () => yearKeys[0] ?? String(new Date().getFullYear())
  );

  const activeYear = snapshot.years[selectedYear]
    ? selectedYear
    : yearKeys[0] ?? String(new Date().getFullYear());

  const yearData = snapshot.years[activeYear] ?? {
    total: 0,
    days: [],
  };

  const languageCount = useMemo(
    () =>
      new Set(
        snapshot.repos
          .map((repo) => repo.language)
          .filter((language) => language && language !== "Other")
      ).size,
    [snapshot.repos]
  );

  const featured = useMemo(
    () =>
      featuredRepos.map((config) => {
        const repo = snapshot.repos.find(
          (item) => item.name.toLowerCase() === config.name.toLowerCase()
        );

        return {
          name: config.displayName ?? config.name,
          description:
            config.description ||
            repo?.description ||
            "A public repository on GitHub.",
          language: repo?.language ?? config.language ?? "Other",
          pushedAt: repo?.pushedAt ?? config.pushedAt ?? "",
          htmlUrl: config.htmlUrl,
          homepage: config.homepage ?? repo?.homepage ?? "",
        };
      }),
    [snapshot.repos]
  );

  return (
    <section className="github-panel" data-testid="github-panel" aria-label="GitHub activity">
      <header className="github-titlebar">
        <div className="github-title">
          <Github size={19} strokeWidth={1.5} aria-hidden="true" />
          <span>~/github</span>
          <span className="github-live-dot" aria-hidden="true" />
        </div>
        <a
          className="github-profile-link"
          href={snapshot.user.htmlUrl || GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          View profile
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </header>

      <div className="github-content">
        <div className="github-stats">
          <div className="github-stat" data-testid="github-stat-contributions">
            <strong>{snapshot.last12Months.total}</strong>
            <span>contributions</span>
            <em>last 12 months</em>
          </div>
          <div className="github-stat" data-testid="github-stat-repos">
            <strong>{snapshot.user.publicRepos}</strong>
            <span>public repos</span>
            <em>and counting</em>
          </div>
          <div className="github-stat" data-testid="github-stat-languages">
            <strong>{languageCount}</strong>
            <span>languages</span>
            <em>in public repos</em>
          </div>
        </div>

        <GitHubHeatmap
          year={activeYear}
          total={yearData.total}
          days={yearData.days}
          years={yearKeys}
          onYearChange={setSelectedYear}
        />

        <div className="github-repos-section">
          <div className="github-repos-head">
            <h3 className="github-kicker">Featured repositories</h3>
            <span className="github-repo-count">{snapshot.repos.length} public</span>
          </div>

          <div className="github-repos">
            {featured.map((repo) => (
              <a
                className="github-repo"
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                key={repo.name}
                data-testid="github-repo"
              >
                <span className="github-repo-top">
                  <span className="github-repo-name">{repo.name}</span>
                  <ArrowUpRight
                    className="github-repo-arrow"
                    size={18}
                    aria-hidden="true"
                  />
                </span>
                <span className="github-repo-desc">{repo.description}</span>
                <span className="github-repo-meta">
                  <span className="github-repo-language">
                    <span className="github-language-dot" aria-hidden="true" />
                    {repo.language}
                  </span>
                  {repo.pushedAt && <span>{timeAgo(repo.pushedAt)}</span>}
                  {repo.homepage && <span className="github-repo-live">live</span>}
                </span>
              </a>
            ))}
          </div>
        </div>

        <p className="github-private-note">
          <LockKeyhole size={16} aria-hidden="true" />
          Most of my day-to-day work lives in private and client repos. This is
          the public side.
        </p>

        <div className="github-footer">
          <a
            className="github-view-all"
            href={snapshot.user.htmlUrl || GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            View all repositories
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <span className="github-synced">
            synced <time dateTime={snapshot.updatedAt}>{timeAgo(snapshot.updatedAt)}</time>
          </span>
        </div>
      </div>
    </section>
  );
};

export default GitHubPanel;
