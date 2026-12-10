export const GITHUB_USERNAME = "shaun-j-barreto";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

export type FeaturedRepoConfig = {
  name: string;
  displayName?: string;
  description: string;
  language?: string;
  htmlUrl: string;
  homepage?: string;
  pushedAt?: string;
};

/**
 * Curated on purpose. The public repo list also contains old coursework, which
 * is useful context for the profile but not useful on the homepage.
 */
export const featuredRepos: FeaturedRepoConfig[] = [
  {
    name: "blueprint",
    displayName: "Blueprint",
    description:
      "Full-stack project workspace for small teams: Next.js, Express, PostgreSQL, role-based permissions, and email invitations.",
    htmlUrl: "https://github.com/shaun-j-barreto/blueprint",
    homepage: "https://blueprint-beryl-theta.vercel.app/",
  },
  {
    name: "airesume",
    displayName: "Shortlist",
    description:
      "AI resume analyzer that scores ATS compatibility and gives actionable, role-aware feedback.",
    htmlUrl: "https://github.com/shaun-j-barreto/airesume",
    homepage: "https://airesume-beta-two.vercel.app/",
  },
  {
    name: "Sooper-Restaurant",
    displayName: "Souper",
    description:
      "Restaurant site built to practice CSS Grid, with a cohesive AI-generated visual identity.",
    htmlUrl: "https://github.com/shaun-j-barreto/Sooper-Restaurant",
    homepage: "https://sooper-restaurant.vercel.app/",
  },
  {
    name: "Portfolio",
    displayName: "This portfolio",
    description:
      "The app-like portfolio you're looking at: React, TypeScript, Motion, and a terminal-inspired shell.",
    language: "TypeScript",
    htmlUrl: "https://github.com/ShaunZap/Portfolio",
    homepage: "https://portfolio-seven-omega-20.vercel.app/",
  },
];
