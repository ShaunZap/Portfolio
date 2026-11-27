export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  src: string;
};

export const tracks: Track[] = [
  {
    id: "gravity breach",
    title: "Gravity Breach",
    artist: "SJB",
    album: "Gravity",
    src: "/audio/Gravity_Breach.mp3",
  },
  {
    id: "first light",
    title: "First Light",
    artist: "SJB",
    album: "Gravity",
    src: "/audio/First_Light.mp3",
  },
  {
    id: "morning",
    title: "Morning",
    artist: "SJB",
    album: "Gravity",
    src: "/audio/Morning.mp3",
  },
  {
    id: "ocean waves",
    title: "Ocean Waves",
    artist: "SJB",
    album: "Gravity",
    src: "/audio/Ocean_Waves.mp3",
  },
];
