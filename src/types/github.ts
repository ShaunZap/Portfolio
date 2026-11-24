export type GitHubDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type GitHubContributionYear = {
  total: number;
  days: GitHubDay[];
};

export type GitHubUser = {
  login: string;
  name: string;
  bio: string;
  avatarUrl: string;
  followers: number;
  publicRepos: number;
  htmlUrl: string;
};

export type GitHubRepo = {
  name: string;
  description: string;
  language: string;
  pushedAt: string;
  htmlUrl: string;
  homepage: string;
  stars: number;
  forks: number;
};

export type GitHubSnapshot = {
  updatedAt: string;
  user: GitHubUser;
  last12Months: GitHubContributionYear;
  years: Record<string, GitHubContributionYear>;
  repos: GitHubRepo[];
};
