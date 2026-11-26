export type ChopperPhase = "ready" | "playing" | "paused" | "crashed";

export type ChopperConfig = {
  gravity: number;
  flapVelocity: number;
  maxFallSpeed: number;
  chopperSize: number;
  pylonWidth: number;
  baseGap: number;
  minGap: number;
  gapStep: number;
  baseSpeed: number;
  maxSpeed: number;
  speedStep: number;
  baseSpacing: number;
  minSpacing: number;
  spacingStep: number;
  coreChance: number;
  coreRadius: number;
  shieldPerCores: number;
  maxShields: number;
  invulnerableTime: number;
  waveSize: number;
  margin: number;
};

export type ChopperState = {
  phase: ChopperPhase;
  width: number;
  height: number;
  config: ChopperConfig;
  time: number;
  elapsed: number;
  chopper: {
    x: number;
    y: number;
    vy: number;
    rotation: number;
  };
  pylons: Pylon[];
  cores: Core[];
  score: number;
  gates: number;
  streak: number;
  bestStreak: number;
  multiplier: number;
  shield: number;
  shieldCores: number;
  coresCollected: number;
  wave: number;
  speed: number;
  gapHeight: number;
  spacing: number;
  invulnerable: number;
  distance: number;
  nextPylonId: number;
  nextCoreId: number;
  rngState: number;
  events: ChopperEvent[];
};

export type Pylon = {
  id: number;
  x: number;
  width: number;
  gapY: number;
  gapHeight: number;
  baseGapY: number;
  driftAmplitude: number;
  driftSpeed: number;
  driftPhase: number;
  scored: boolean;
};

export type Core = {
  id: number;
  x: number;
  y: number;
  radius: number;
  collected: boolean;
  spin: number;
};

export type ChopperEventType =
  | "score"
  | "near-miss"
  | "core"
  | "shield"
  | "shield-hit"
  | "wave"
  | "crash";

export type ChopperEvent = {
  type: ChopperEventType;
  value?: number;
};

export type ParticleKind = "spark" | "smoke" | "debris";

export type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  kind: ParticleKind;
};

export type Building = {
  x: number;
  width: number;
  height: number;
};

export type Cloud = {
  x: number;
  y: number;
  width: number;
  speed: number;
  opacity: number;
};

export type ChopperEffects = {
  time: number;
  particles: Particle[];
  shake: number;
  flash: number;
  toast: { text: string; ttl: number; max: number } | null;
  buildings: Building[];
  clouds: Cloud[];
  span: number;
  exhaustTimer: number;
};

export type ChopperPalette = {
  bg: string;
  panel: string;
  panelAlt: string;
  line: string;
  lineSoft: string;
  dim: string;
  text: string;
  bright: string;
  accent: string;
  accentText: string;
  accentMuted: string;
};

export type ChopperHud = {
  phase: ChopperPhase;
  score: number;
  best: number;
  wave: number;
  multiplier: number;
  shield: number;
  newBest: boolean;
  runs: number;
  bestCombo: number;
  gates: number;
  cores: number;
};
