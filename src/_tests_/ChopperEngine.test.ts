import { describe, expect, it } from "vitest";
import {
  createChopperState,
  flapChopper,
  resizeChopperState,
  startRun,
  stepChopper,
  toggleChopperPause,
} from "../game/chopper/engine";
import type { ChopperState, Pylon } from "../game/chopper/types";

const makeState = (width = 640, height = 560) =>
  createChopperState({ width, height, seed: 12345 });

const makePylon = (
  state: ChopperState,
  overrides: Partial<Pylon> = {}
): Pylon => ({
  id: 900,
  x: state.chopper.x - 200,
  width: state.config.pylonWidth,
  gapY: state.chopper.y,
  gapHeight: state.config.baseGap,
  baseGapY: state.chopper.y,
  driftAmplitude: 0,
  driftSpeed: 0,
  driftPhase: 0,
  scored: false,
  ...overrides,
});

describe("chopper engine", () => {
  it("starts in a ready state with a scaled config", () => {
    const state = makeState();

    expect(state.phase).toBe("ready");
    expect(state.score).toBe(0);
    expect(state.pylons).toHaveLength(0);
    expect(state.config.baseGap).toBeGreaterThan(100);
    expect(state.chopper.y).toBe(280);
  });

  it("starts a run with one pylon and no score", () => {
    const state = makeState();
    startRun(state, 7);

    expect(state.phase).toBe("playing");
    expect(state.pylons).toHaveLength(1);
    expect(state.score).toBe(0);
    expect(state.events).toHaveLength(0);
    expect(state.chopper.vy).toBe(0);

    const pylon = state.pylons[0];
    expect(pylon.x).toBeGreaterThan(state.chopper.x);
    expect(pylon.x).toBeLessThan(state.width);
    expect(pylon.gapY - pylon.gapHeight / 2).toBeGreaterThanOrEqual(0);
    expect(pylon.gapY + pylon.gapHeight / 2).toBeLessThanOrEqual(state.height);
  });

  it("flaps upward only while playing", () => {
    const state = makeState();

    expect(flapChopper(state)).toBe(false);

    startRun(state, 7);
    expect(flapChopper(state)).toBe(true);
    expect(state.chopper.vy).toBe(state.config.flapVelocity);
  });

  it("applies gravity and moves pylons during a step", () => {
    const state = makeState();
    startRun(state, 7);

    const pylonX = state.pylons[0].x;
    const beforeVy = state.chopper.vy;
    stepChopper(state, 1 / 60);

    expect(state.chopper.vy).toBeGreaterThan(beforeVy);
    expect(state.pylons[0].x).toBeLessThan(pylonX);
    expect(state.time).toBeCloseTo(1 / 60);
  });

  it("scores a gate, increments the streak, and keeps the multiplier", () => {
    const state = makeState();
    startRun(state, 7);

    state.pylons = [
      makePylon(state, {
        x: state.chopper.x - state.config.pylonWidth - 20,
      }),
    ];
    state.pylons[0].scored = false;

    stepChopper(state, 1 / 120);

    expect(state.phase).toBe("playing");
    expect(state.gates).toBe(1);
    expect(state.streak).toBe(1);
    expect(state.multiplier).toBe(1);
    expect(state.score).toBe(1);
    expect(state.events.some((event) => event.type === "score")).toBe(true);
  });

  it("raises the multiplier every five gates", () => {
    const state = makeState();
    startRun(state, 7);

    for (let gate = 0; gate < 5; gate += 1) {
      state.pylons = [
        makePylon(state, {
          x: state.chopper.x - state.config.pylonWidth - 20,
        }),
      ];
      stepChopper(state, 1 / 120);
    }

    expect(state.gates).toBe(5);
    expect(state.streak).toBe(5);
    expect(state.multiplier).toBe(2);
  });

  it("crashes when the chopper hits a pylon", () => {
    const state = makeState();
    startRun(state, 7);

    state.pylons = [
      makePylon(state, {
        x: state.chopper.x,
        gapY: 80,
        baseGapY: 80,
      }),
    ];
    state.chopper.y = state.height / 2;

    stepChopper(state, 1 / 120);

    expect(state.phase).toBe("crashed");
    expect(state.events.some((event) => event.type === "crash")).toBe(true);
  });

  it("uses a shield instead of crashing", () => {
    const state = makeState();
    startRun(state, 7);

    state.shield = 1;
    state.pylons = [
      makePylon(state, {
        x: state.chopper.x,
        gapY: 80,
        baseGapY: 80,
      }),
    ];
    state.chopper.y = state.height / 2;

    stepChopper(state, 1 / 120);

    expect(state.phase).toBe("playing");
    expect(state.shield).toBe(0);
    expect(state.invulnerable).toBeGreaterThan(0);
    expect(
      state.events.some((event) => event.type === "shield-hit")
    ).toBe(true);
  });

  it("collects cores and grants a shield after five", () => {
    const state = makeState();
    startRun(state, 7);

    for (let index = 0; index < 5; index += 1) {
      state.cores = [
        {
          id: 100 + index,
          x: state.chopper.x,
          y: state.chopper.y,
          radius: 8,
          collected: false,
          spin: 0,
        },
      ];

      stepChopper(state, 1 / 120);
    }

    expect(state.coresCollected).toBe(5);
    expect(state.shield).toBe(1);
    expect(state.shieldCores).toBe(0);
    expect(state.events.some((event) => event.type === "shield")).toBe(true);
  });

  it("advances a wave every ten gates and raises difficulty", () => {
    const state = makeState();
    startRun(state, 7);

    state.gates = 9;
    state.streak = 9;
    const speed = state.speed;
    const gap = state.gapHeight;

    state.pylons = [
      makePylon(state, {
        x: state.chopper.x - state.config.pylonWidth - 20,
      }),
    ];
    stepChopper(state, 1 / 120);

    expect(state.gates).toBe(10);
    expect(state.wave).toBe(2);
    expect(state.speed).toBeGreaterThan(speed);
    expect(state.gapHeight).toBeLessThan(gap);
    expect(state.events.some((event) => event.type === "wave")).toBe(true);
  });

  it("pauses and resumes", () => {
    const state = makeState();
    startRun(state, 7);

    toggleChopperPause(state);
    expect(state.phase).toBe("paused");

    toggleChopperPause(state);
    expect(state.phase).toBe("playing");
  });

  it("reflows the chopper and pylons when the tile is resized", () => {
    const state = makeState();
    startRun(state, 7);
    state.chopper.y = 560;

    resizeChopperState(state, 360, 220);

    const hitbox = state.config.chopperSize * 0.34;
    expect(state.width).toBe(360);
    expect(state.height).toBe(220);
    expect(state.chopper.y).toBeLessThanOrEqual(220 - hitbox);
    expect(state.chopper.y).toBeGreaterThanOrEqual(hitbox);
    expect(state.config.baseGap).toBeLessThan(190);
  });

  it("spawns a consistent sequence for the same seed", () => {
    const first = makeState();
    const second = makeState();
    startRun(first, 99);
    startRun(second, 99);
    first.invulnerable = 1_000_000;
    second.invulnerable = 1_000_000;

    for (let index = 0; index < 240; index += 1) {
      stepChopper(first, 1 / 120);
      stepChopper(second, 1 / 120);
    }

    expect(first.pylons.map((pylon) => pylon.x)).toEqual(
      second.pylons.map((pylon) => pylon.x)
    );
    expect(first.pylons.map((pylon) => pylon.gapY)).toEqual(
      second.pylons.map((pylon) => pylon.gapY)
    );
  });
});
