export type ChangelogEntry = {
  id: string;
  date: string;
  title: string;
  detail: string;
  href: string;
};

export const changelog: ChangelogEntry[] = [
  {
    id: "2026-12-10-blueprint-refresh",
    date: "2026-12-10",
    title: "Blueprint, rebuilt from the live build",
    detail:
      "Blueprint's case study now follows the shipped app: four task views, two-layer RBAC, Brevo email, and a free-tier migration off AWS. Fresh screenshots and the new live URL are in place, and the retired stack is recorded accurately.",
    href: "/projects/blueprint",
  },
  {
    id: "2026-12-07-visitor-counter",
    date: "2026-12-07",
    title: "Site visits, counted",
    detail:
      "A small terminal-style visitor readout now sits in the center of the footer. It counts once per browser session, uses the theme's green/orange accent, and hides quietly if the counter service is unreachable.",
    href: "/",
  },
  {
    id: "2026-11-29-boot-screen",
    date: "2026-11-29",
    title: "Terminal boot sequence",
    detail:
      "The site now opens with a one-per-session boot terminal: process lines, a progress bar, and a skip control. It follows the active theme, uses the existing green/orange accents, and is bypassed entirely under reduced motion.",
    href: "/",
  },
  {
    id: "2026-11-27-neutral-light",
    date: "2026-11-27",
    title: "Neutral light, orange sparks",
    detail:
      "Light mode is now neutral grey with a light-orange accent on tags, bullets, cursors, numbers, the contribution calendar, and a few key controls. Brand imagery keeps its colour, the footer home control is a flat orange circle that keeps its erratic jitter, and the GitHub calendar refreshes live in the browser with the committed snapshot as a fallback.",
    href: "/",
  },
  {
    id: "2026-11-27-terminal-flight",
    date: "2026-11-27",
    title: "Terminal titles, brighter light",
    detail:
      "Page titles now run on a JetBrains Mono terminal prompt with a block cursor. Light mode gets a brighter tangerine accent, stronger matrix fields, visible contribution cells, and a cleaner game briefing without scrollbars.",
    href: "/",
  },
  {
    id: "2026-11-26-light-pass",
    date: "2026-11-26",
    title: "Light mode, recalibrated",
    detail:
      "Darker secondary text, bright tangerine fills with deep orange text, cleaner hover states without grey washes, and a stronger matrix field on the home launcher.",
    href: "/",
  },
  {
    id: "2026-11-26-ember-matrix",
    date: "2026-11-26",
    title: "Ember light, matrix hover",
    detail:
      "Light mode now uses a burnt-orange accent, the project index is a dossier with metrics and previews, credentials are a proper register, and cards react to the pointer with a matrix glyph field.",
    href: "/projects",
  },
  {
    id: "2026-11-26-flight-protocol",
    date: "2026-11-26",
    title: "Flight protocol",
    detail:
      "Chopper is now a canvas mini-game with waves, cores, shields, combos, and a real pause. The home links are launcher cards, and the links sheet layers correctly above the game.",
    href: "/",
  },
  {
    id: "2026-11-26-readability",
    date: "2026-11-26",
    title: "Bigger type, uninterrupted music",
    detail:
      "Text and icons are sized for comfortable reading, and the now-playing deck keeps running with a header control on every other page.",
    href: "/",
  },
  {
    id: "2026-11-26-case-studies",
    date: "2026-11-26",
    title: "Case studies, expanded",
    detail:
      "Blueprint, Shortlist, AnimeRealm, Souper, and this portfolio now have full write-ups with decisions, constraints, and results.",
    href: "/projects",
  },
  {
    id: "2026-11-26-now-playing",
    date: "2026-11-26",
    title: "Now playing",
    detail:
      "A small music deck replaced the old now panel. Pick a track and let it run while you browse.",
    href: "/",
  },
  {
    id: "2026-11-25-command-palette",
    date: "2026-11-25",
    title: "A command palette",
    detail:
      "Press Command K or Control K to jump between pages, projects, and actions.",
    href: "/",
  },
  {
    id: "2026-11-24-skills",
    date: "2026-11-24",
    title: "Skills, rebuilt",
    detail:
      "An interactive constellation, evidence-first cards, and no invented percentages.",
    href: "/skills",
  },
];

export const formatChangelogDate = (value: string) => {
  const [year, month, day] = value.split("-");
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return `${day} ${months[Number(month) - 1]} ${year}`;
};
