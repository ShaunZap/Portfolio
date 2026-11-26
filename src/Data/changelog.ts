export type ChangelogEntry = {
  id: string;
  date: string;
  title: string;
  detail: string;
  href: string;
};

export const changelog: ChangelogEntry[] = [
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
