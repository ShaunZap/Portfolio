import { createChopperConfig } from "./config";
import type {
  ChopperEvent,
  ChopperEventType,
  ChopperState,
  Pylon,
} from "./types";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const nextRandom = (state: ChopperState) => {
  state.rngState = (state.rngState + 0x6d2b79f5) >>> 0;
  let t = state.rngState;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const pushEvent = (
  state: ChopperState,
  type: ChopperEventType,
  value?: number
) => {
  const event: ChopperEvent = { type };
  if (typeof value === "number") event.value = value;
  state.events.push(event);
};

const chopperX = (width: number, size: number) =>
  Math.max(size * 1.5, Math.min(width * 0.2, 112));

export const createChopperState = ({
  width,
  height,
  seed = Date.now(),
}: {
  width: number;
  height: number;
  seed?: number;
}): ChopperState => {
  const config = createChopperConfig(width, height);

  return {
    phase: "ready",
    width,
    height,
    config,
    time: 0,
    elapsed: 0,
    chopper: {
      x: chopperX(width, config.chopperSize),
      y: height / 2,
      vy: 0,
      rotation: 0,
    },
    pylons: [],
    cores: [],
    score: 0,
    gates: 0,
    streak: 0,
    bestStreak: 0,
    multiplier: 1,
    shield: 0,
    shieldCores: 0,
    coresCollected: 0,
    wave: 1,
    speed: config.baseSpeed,
    gapHeight: config.baseGap,
    spacing: config.baseSpacing,
    invulnerable: 0,
    distance: 0,
    nextPylonId: 1,
    nextCoreId: 1,
    rngState: seed >>> 0,
    events: [],
  };
};

export const startRun = (state: ChopperState, seed?: number) => {
  const { config } = state;

  state.phase = "playing";
  state.time = 0;
  state.elapsed = 0;
  state.score = 0;
  state.gates = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.multiplier = 1;
  state.shield = 0;
  state.shieldCores = 0;
  state.coresCollected = 0;
  state.wave = 1;
  state.speed = config.baseSpeed;
  state.gapHeight = config.baseGap;
  state.spacing = config.baseSpacing;
  state.invulnerable = 0;
  state.distance = 0;
  state.pylons = [];
  state.cores = [];
  state.events = [];
  state.rngState = (seed ?? ((Date.now() ^ (state.rngState + 1)) >>> 0)) >>> 0;

  state.chopper.x = chopperX(state.width, config.chopperSize);
  state.chopper.y = state.height / 2;
  state.chopper.vy = 0;
  state.chopper.rotation = 0;

  spawnPylon(
    state,
    Math.max(state.chopper.x + 180, state.width * 0.62)
  );
};

export const flapChopper = (state: ChopperState) => {
  if (state.phase !== "playing") return false;
  state.chopper.vy = state.config.flapVelocity;
  return true;
};

export const toggleChopperPause = (state: ChopperState) => {
  if (state.phase === "playing") {
    state.phase = "paused";
  } else if (state.phase === "paused") {
    state.phase = "playing";
  }
};

export const spawnPylon = (state: ChopperState, x: number) => {
  const { config, height } = state;
  const gapHeight = Math.min(state.gapHeight, Math.max(40, height - 20));
  const halfGap = gapHeight / 2;
  const minCenter = config.margin + halfGap;
  const maxCenter = height - config.margin - halfGap;
  const last = state.pylons[state.pylons.length - 1];

  let center: number;
  if (maxCenter <= minCenter) {
    center = height / 2;
  } else if (last) {
    const delta = (nextRandom(state) * 2 - 1) * height * 0.3;
    center = clamp(last.baseGapY + delta, minCenter, maxCenter);
  } else {
    center = clamp(height * (0.36 + nextRandom(state) * 0.28), minCenter, maxCenter);
  }

  const drifting = state.wave >= 2 && maxCenter > minCenter + 8;
  const driftAmplitude = drifting
    ? Math.min(
        gapHeight * (0.08 + nextRandom(state) * 0.1),
        Math.max(0, (maxCenter - minCenter) / 2 - 2)
      )
    : 0;

  const pylon: Pylon = {
    id: state.nextPylonId++,
    x,
    width: config.pylonWidth,
    gapY: center,
    gapHeight,
    baseGapY: center,
    driftAmplitude,
    driftSpeed: 0.7 + nextRandom(state) * 0.7,
    driftPhase: nextRandom(state) * Math.PI * 2,
    scored: false,
  };

  state.pylons.push(pylon);

  if (nextRandom(state) < config.coreChance && maxCenter > minCenter) {
    const offset = (nextRandom(state) * 2 - 1) * gapHeight * 0.26;
    state.cores.push({
      id: state.nextCoreId++,
      x: x + config.pylonWidth / 2,
      y: clamp(
        center + offset,
        config.margin + config.coreRadius + 4,
        height - config.margin - config.coreRadius - 4
      ),
      radius: config.coreRadius,
      collected: false,
      spin: nextRandom(state) * Math.PI * 2,
    });
  }
};

const crash = (state: ChopperState) => {
  state.phase = "crashed";
  state.streak = 0;
  state.multiplier = 1;
  pushEvent(state, "crash");
};

const absorbHit = (state: ChopperState) => {
  if (state.invulnerable > 0) return false;

  if (state.shield > 0) {
    state.shield -= 1;
    state.invulnerable = state.config.invulnerableTime;
    state.streak = 0;
    state.multiplier = 1;
    pushEvent(state, "shield-hit");
    return false;
  }

  crash(state);
  return true;
};

export const stepChopper = (state: ChopperState, delta: number) => {
  if (state.phase !== "playing") return;

  const dt = Math.min(Math.max(delta, 0), 0.05);
  if (dt === 0) return;

  const { config } = state;
  const hitbox = config.chopperSize * 0.34;

  state.time += dt;
  state.elapsed += dt;
  state.invulnerable = Math.max(0, state.invulnerable - dt);
  state.distance += state.speed * dt;

  state.chopper.vy = Math.min(
    config.maxFallSpeed,
    state.chopper.vy + config.gravity * dt
  );
  state.chopper.y += state.chopper.vy * dt;
  state.chopper.rotation = clamp(
    state.chopper.vy / config.maxFallSpeed,
    -0.4,
    0.55
  );

  for (const pylon of state.pylons) {
    pylon.x -= state.speed * dt;

    if (pylon.driftAmplitude > 0) {
      const minCenter = config.margin + pylon.gapHeight / 2;
      const maxCenter = state.height - config.margin - pylon.gapHeight / 2;

      if (maxCenter > minCenter) {
        pylon.gapY = clamp(
          pylon.baseGapY +
            Math.sin(
              state.elapsed * pylon.driftSpeed + pylon.driftPhase
            ) *
              pylon.driftAmplitude,
          minCenter,
          maxCenter
        );
      }
    }
  }

  for (const core of state.cores) {
    core.x -= state.speed * dt;
  }

  const lastPylon = state.pylons[state.pylons.length - 1];
  if (!lastPylon || lastPylon.x + lastPylon.width < state.width - state.spacing) {
    spawnPylon(state, state.width + 24);
  }

  for (const pylon of state.pylons) {
    if (pylon.scored) continue;
    if (pylon.x + pylon.width >= state.chopper.x - hitbox) continue;

    pylon.scored = true;
    state.gates += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.multiplier = Math.min(5, 1 + Math.floor(state.streak / 5));
    state.score += state.multiplier;

    const gapTop = pylon.gapY - pylon.gapHeight / 2;
    const gapBottom = pylon.gapY + pylon.gapHeight / 2;
    const clearance = Math.min(
      Math.abs(state.chopper.y - hitbox - gapTop),
      Math.abs(gapBottom - (state.chopper.y + hitbox))
    );

    if (clearance < 10) {
      state.score += 1;
      pushEvent(state, "near-miss", 1);
    }

    pushEvent(state, "score", state.multiplier);

    if (state.gates % config.waveSize === 0) {
      state.wave += 1;
      state.speed = Math.min(
        config.maxSpeed,
        config.baseSpeed + (state.wave - 1) * config.speedStep
      );
      state.gapHeight = Math.max(
        config.minGap,
        config.baseGap - (state.wave - 1) * config.gapStep
      );
      state.spacing = Math.max(
        config.minSpacing,
        config.baseSpacing - (state.wave - 1) * config.spacingStep
      );
      pushEvent(state, "wave", state.wave);
    }
  }

  for (const core of state.cores) {
    if (core.collected) continue;

    const distance = Math.hypot(
      core.x - state.chopper.x,
      core.y - state.chopper.y
    );

    if (distance > core.radius + config.chopperSize * 0.42) continue;

    core.collected = true;
    state.coresCollected += 1;
    state.score += 2;
    state.shieldCores += 1;
    pushEvent(state, "core");

    if (state.shieldCores >= config.shieldPerCores) {
      state.shieldCores = 0;
      if (state.shield < config.maxShields) {
        state.shield += 1;
        pushEvent(state, "shield");
      }
    }
  }

  if (state.chopper.y - hitbox < 0) {
    state.chopper.y = hitbox;
    state.chopper.vy = Math.max(state.chopper.vy, 80);
    absorbHit(state);
  }

  if (state.chopper.y + hitbox > state.height) {
    state.chopper.y = state.height - hitbox;
    state.chopper.vy = config.flapVelocity * 0.7;
    absorbHit(state);
  }

  if (state.phase === "playing" && state.invulnerable <= 0) {
    for (const pylon of state.pylons) {
      const top = pylon.gapY - pylon.gapHeight / 2;
      const bottom = pylon.gapY + pylon.gapHeight / 2;
      const overlapsX =
        state.chopper.x + hitbox > pylon.x &&
        state.chopper.x - hitbox < pylon.x + pylon.width;

      if (
        overlapsX &&
        (state.chopper.y - hitbox < top ||
          state.chopper.y + hitbox > bottom)
      ) {
        absorbHit(state);
        break;
      }
    }
  }

  state.pylons = state.pylons.filter((pylon) => pylon.x + pylon.width > -12);
  state.cores = state.cores.filter(
    (core) => !core.collected && core.x > -24
  );
};

export const resizeChopperState = (
  state: ChopperState,
  width: number,
  height: number
) => {
  if (width <= 0 || height <= 0) return;

  state.width = width;
  state.height = height;
  state.config = createChopperConfig(width, height);

  const { config } = state;
  const hitbox = config.chopperSize * 0.34;

  state.chopper.x = chopperX(width, config.chopperSize);
  state.chopper.y = clamp(state.chopper.y, hitbox, height - hitbox);

  if (state.phase === "ready") {
    state.chopper.y = height / 2;
    state.gapHeight = config.baseGap;
    state.speed = config.baseSpeed;
    state.spacing = config.baseSpacing;
  } else {
    state.gapHeight = clamp(state.gapHeight, config.minGap, config.baseGap);
    state.speed = clamp(state.speed, config.baseSpeed, config.maxSpeed);
    state.spacing = clamp(
      state.spacing,
      config.minSpacing,
      config.baseSpacing
    );
  }

  for (const pylon of state.pylons) {
    pylon.width = config.pylonWidth;
    pylon.gapHeight = clamp(
      pylon.gapHeight,
      Math.min(config.minGap, height - 20),
      Math.max(40, height - 20)
    );
    const minCenter = config.margin + pylon.gapHeight / 2;
    const maxCenter = height - config.margin - pylon.gapHeight / 2;
    pylon.baseGapY = clamp(
      pylon.baseGapY,
      minCenter,
      Math.max(minCenter, maxCenter)
    );
    pylon.gapY = clamp(
      pylon.gapY,
      minCenter,
      Math.max(minCenter, maxCenter)
    );
  }

  for (const core of state.cores) {
    core.y = clamp(
      core.y,
      config.margin + core.radius,
      height - config.margin - core.radius
    );
  }
};
