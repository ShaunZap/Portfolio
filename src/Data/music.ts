export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  src: string;
};

export const tracks: Track[] = [
  {
    id: "lose-yourself",
    title: "Lose Yourself",
    artist: "Eminem",
    album: "8 Mile",
    src: "/audio/lose-yourself.m4a",
  },
  {
    id: "24k-magic",
    title: "24K Magic",
    artist: "Bruno Mars",
    album: "24K Magic",
    src: "/audio/24k-magic.m4a",
  },
  {
    id: "beautiful",
    title: "Beautiful",
    artist: "Akon ft. Colby O'Donis & Kardinal Offishall",
    album: "Freedom",
    src: "/audio/beautiful.m4a",
  },
  {
    id: "all-star",
    title: "All Star",
    artist: "Smash Mouth",
    album: "Astro Lounge",
    src: "/audio/all-star.m4a",
  },
];
