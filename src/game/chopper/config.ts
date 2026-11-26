import type { ChopperConfig } from "./types";

export const CHOPPER_BEST_KEY = "chopper-best-score";
export const CHOPPER_BEST_COMBO_KEY = "chopper-best-combo";
export const CHOPPER_RUNS_KEY = "chopper-runs";
export const CHOPPER_SOUND_KEY = "chopper-sound";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * Physics scale with the tile height so the game feels the same in the small
 * mobile tile and the large desktop tile.
 */
export const createChopperConfig = (
  width: number,
  height: number
): ChopperConfig => {
  const scale = clamp(height / 580, 0.62, 1.08);
  const baseGap = clamp(height * 0.33, 118, 190);

  return {
    gravity: 1450 * scale,
    flapVelocity: -430 * scale,
    maxFallSpeed: 760 * scale,
    chopperSize: clamp(height * 0.072, 30, 42),
    pylonWidth: clamp(width * 0.075, 34, 52),
    baseGap,
    minGap: clamp(baseGap * 0.82, 96, 152),
    gapStep: 7 * scale,
    baseSpeed: 180 * scale,
    maxSpeed: 340 * scale,
    speedStep: 16 * scale,
    baseSpacing: clamp(width * 0.42, 210, 270),
    minSpacing: 168,
    spacingStep: 6,
    coreChance: 0.62,
    coreRadius: clamp(height * 0.014, 6, 9),
    shieldPerCores: 5,
    maxShields: 3,
    invulnerableTime: 1.35,
    waveSize: 10,
    margin: clamp(height * 0.055, 18, 30),
  };
};

export const readStoredNumber = (key: string, fallback = 0) => {
  try {
    const value = Number(window.localStorage.getItem(key));
    return Number.isFinite(value) ? value : fallback;
  } catch {
    return fallback;
  }
};

export const writeStoredNumber = (key: string, value: number) => {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    // Storage is optional.
  }
};

export const readStoredSound = () => {
  try {
    return window.localStorage.getItem(CHOPPER_SOUND_KEY) === "on";
  } catch {
    return false;
  }
};

export const writeStoredSound = (enabled: boolean) => {
  try {
    window.localStorage.setItem(CHOPPER_SOUND_KEY, enabled ? "on" : "off");
  } catch {
    // Storage is optional.
  }
};
