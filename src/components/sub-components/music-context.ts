import { createContext, useContext } from "react";
import type { Track } from "../../Data/music";

export type MusicContextValue = {
  tracks: Track[];
  index: number;
  track: Track;
  playing: boolean;
  hasStarted: boolean;
  volume: number;
  muted: boolean;
  currentTime: number;
  duration: number;
  error: string | null;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  stop: () => void;
  next: () => void;
  previous: () => void;
  selectTrack: (index: number, autoplay?: boolean) => void;
  seek: (time: number) => void;
  changeVolume: (value: number) => void;
  toggleMute: () => void;
};

export const MusicContext = createContext<MusicContextValue | null>(null);

export const useMusic = () => {
  const value = useContext(MusicContext);
  if (!value) {
    throw new Error("useMusic must be used inside a MusicProvider");
  }
  return value;
};

export const useMusicOptional = () => useContext(MusicContext);
