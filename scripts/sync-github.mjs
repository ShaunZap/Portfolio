#!/usr/bin/env node

/**
 * Fetches a small, static snapshot of the public GitHub profile so the site can
 * render activity without exposing a token or hitting rate limits at runtime.
 *
 * Usage: npm run sync:github
 * Optional env: GITHUB_TOKEN (raises the REST rate limit)
 */

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "shaun-j-barreto";
const OUTPUT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../src/Data/github.json"
);
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = [CURRENT_YEAR - 1, CURRENT_YEAR];

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "shaun-portfolio-sync",
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function getJson(url, label) {
  const response = await fetch(url, { headers });

  if (!response.ok) {
    throw new Error(`${label} failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

function normaliseContributionYear(payload) {
  const total =
    typeof payload?.total === "number"
      ? payload.total
      : Object.values(payload?.total ?? {}).reduce(
          (sum, value) => sum + Number(value || 0),
          0
        );

  return {
    total,
    days: (payload?.contributions ?? []).map((day) => ({
      date: day.date,
      count: Number(day.count) || 0,
      level: Math.min(4, Math.max(0, Number(day.level) || 0)),
    })),
  };
}

function normaliseRepo(repo) {
  return {
    name: repo.name,
    description: repo.description || "",
    language: repo.language || "Other",
    pushedAt: repo.pushed_at || repo.updated_at || "",
    htmlUrl: repo.html_url,
    homepage: repo.homepage || "",
    stars: repo.stargazers_count ?? 0,
    forks: repo.forks_count ?? 0,
  };
}

async function main() {
  const [user, repos, last12MonthsPayload, ...yearPayloads] = await Promise.all([
    getJson(`https://api.github.com/users/${USERNAME}`, "GitHub user"),
    getJson(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed`,
      "GitHub repositories"
    ),
    getJson(
      `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`,
      "Contribution calendar (last 12 months)"
    ),
    ...YEARS.map((year) =>
      getJson(
        `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=${year}`,
        `Contribution calendar (${year})`
      )
    ),
  ]);

  const years = Object.fromEntries(
    YEARS.map((year, index) => [
      String(year),
      normaliseContributionYear(yearPayloads[index]),
    ])
  );

  const snapshot = {
    updatedAt: new Date().toISOString(),
    user: {
      login: user.login,
      name: user.name || user.login,
      bio: user.bio || "",
      avatarUrl: user.avatar_url,
      followers: user.followers ?? 0,
      publicRepos: user.public_repos ?? repos.length,
      htmlUrl: user.html_url,
    },
    last12Months: normaliseContributionYear(last12MonthsPayload),
    years,
    repos: repos.map(normaliseRepo),
  };

  await writeFile(OUTPUT, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");

  const total = snapshot.last12Months.total;
  console.log(
    `Wrote ${path.relative(process.cwd(), OUTPUT)} — ${snapshot.repos.length} repos, ${total} contributions in the last 12 months.`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
