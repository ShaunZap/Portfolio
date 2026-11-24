import type { GitHubSnapshot } from "../types/github";

/**
 * A tiny safety net for local development or a failed snapshot sync. The real
 * data lives in github.json; this keeps the panel renderable if that file is
 * ever missing or replaced with invalid data.
 */
export const githubFallback: GitHubSnapshot = {
  updatedAt: "2026-11-24T00:00:00.000Z",
  user: {
    login: "shaun-j-barreto",
    name: "Shaun Jesus Barreto",
    bio: "Full-Stack Engineer | TypeScript, Next.js, Node.js, PostgreSQL",
    avatarUrl: "https://avatars.githubusercontent.com/u/79645582?v=4",
    followers: 9,
    publicRepos: 13,
    htmlUrl: "https://github.com/shaun-j-barreto",
  },
  last12Months: {
    total: 66,
    days: [],
  },
  years: {
    "2025": { total: 48, days: [] },
    "2026": { total: 56, days: [] },
  },
  repos: [],
};
