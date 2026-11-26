import { createContext, useContext } from "react";

export type SoundContextValue = {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  toggle: () => void;
  playClick: () => void;
};

const fallbackSoundContext: SoundContextValue = {
  enabled: true,
  setEnabled: () => undefined,
  toggle: () => undefined,
  playClick: () => undefined,
};

export const SoundContext = createContext<SoundContextValue | null>(null);

export const useSound = () => useContext(SoundContext) ?? fallbackSoundContext;
