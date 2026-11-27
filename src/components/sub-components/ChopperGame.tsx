import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import {
  createChopperState,
  flapChopper,
  resizeChopperState,
  startRun,
  stepChopper,
  toggleChopperPause,
} from "../../game/chopper/engine";
import {
  CHOPPER_BEST_COMBO_KEY,
  CHOPPER_BEST_KEY,
  CHOPPER_RUNS_KEY,
  readStoredNumber,
  readStoredSound,
  writeStoredNumber,
  writeStoredSound,
} from "../../game/chopper/config";
import {
  createEffects,
  readChopperPalette,
  renderChopper,
  resizeEffects,
  setChopperToast,
  spawnBurst,
  updateEffects,
} from "../../game/chopper/render";
import { playChopperSound } from "../../game/chopper/audio";
import type {
  ChopperEffects,
  ChopperHud,
  ChopperPalette,
  ParticleKind,
} from "../../game/chopper/types";
import "../../styles/ChopperGame.css";

const PHASE_LABEL: Record<ChopperHud["phase"], string> = {
  ready: "Ready",
  playing: "In flight",
  paused: "Paused",
  crashed: "Crashed",
};

const pad = (value: number) => String(Math.max(0, value)).padStart(3, "0");
const padTwo = (value: number) => String(Math.max(0, value)).padStart(2, "0");

const makeHud = (): ChopperHud => ({
  phase: "ready",
  score: 0,
  best: readStoredNumber(CHOPPER_BEST_KEY),
  wave: 1,
  multiplier: 1,
  shield: 0,
  newBest: false,
  runs: readStoredNumber(CHOPPER_RUNS_KEY),
  bestCombo: readStoredNumber(CHOPPER_BEST_COMBO_KEY),
  gates: 0,
  cores: 0,
});

const ChopperGame = () => {
  const [hud, setHud] = useState<ChopperHud>(makeHud);
  const [soundOn, setSoundOn] = useState(readStoredSound);
  const [announcement, setAnnouncement] = useState(
    "Chopper ready. Press start flight."
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<ReturnType<typeof createChopperState> | null>(null);
  const effectsRef = useRef<ChopperEffects | null>(null);
  const paletteRef = useRef<ChopperPalette | null>(null);
  const hudRef = useRef<ChopperHud>(hud);
  const bestRef = useRef(hud.best);
  const runsRef = useRef(hud.runs);
  const bestComboRef = useRef(hud.bestCombo);
  const newBestRef = useRef(false);
  const soundRef = useRef(soundOn);
  const reduceMotionRef = useRef(false);

  const publishHud = useCallback(() => {
    const state = stateRef.current;
    if (!state) return;

    const next: ChopperHud = {
      phase: state.phase,
      score: state.score,
      best: bestRef.current,
      wave: state.wave,
      multiplier: state.multiplier,
      shield: state.shield,
      newBest: newBestRef.current,
      runs: runsRef.current,
      bestCombo: bestComboRef.current,
      gates: state.gates,
      cores: state.coresCollected,
    };

    const previous = hudRef.current;
    const changed =
      previous.phase !== next.phase ||
      previous.score !== next.score ||
      previous.best !== next.best ||
      previous.wave !== next.wave ||
      previous.multiplier !== next.multiplier ||
      previous.shield !== next.shield ||
      previous.newBest !== next.newBest ||
      previous.runs !== next.runs ||
      previous.bestCombo !== next.bestCombo ||
      previous.gates !== next.gates ||
      previous.cores !== next.cores;

    if (!changed) return;

    hudRef.current = next;
    setHud(next);
  }, []);

  const drainEvents = useCallback(() => {
    const state = stateRef.current;
    const effects = effectsRef.current;
    if (!state || !effects) return;

    const events = state.events.splice(0, state.events.length);
    const { x, y } = state.chopper;
    const reduced = reduceMotionRef.current;

    const burst = (
      count: number,
      kind: ParticleKind,
      speed = 130
    ) => {
      spawnBurst(
        effects,
        x,
        y,
        reduced ? Math.max(2, Math.ceil(count / 4)) : count,
        kind,
        reduced ? speed * 0.5 : speed
      );
    };

    const shake = (value: number) => {
      effects.shake = reduced ? 0 : value;
    };

    const flash = (value: number) => {
      effects.flash = reduced ? Math.min(value, 0.12) : value;
    };

    for (const event of events) {
      switch (event.type) {
        case "score":
          burst(4, "spark", 80);
          playChopperSound("score", soundRef.current);
          break;

        case "near-miss":
          burst(7, "spark", 150);
          setChopperToast(effects, "NEAR MISS +1", 1);
          break;

        case "core":
          burst(12, "spark", 160);
          playChopperSound("core", soundRef.current);
          break;

        case "shield":
          burst(18, "spark", 190);
          flash(0.35);
          setChopperToast(effects, "SHIELD ONLINE", 1.4);
          playChopperSound("shield", soundRef.current);
          break;

        case "shield-hit":
          burst(18, "debris", 220);
          shake(9);
          flash(0.7);
          setChopperToast(effects, "SHIELD HIT", 1.2);
          playChopperSound("hit", soundRef.current);
          break;

        case "wave":
          setChopperToast(
            effects,
            `WAVE ${padTwo(event.value ?? state.wave)}`,
            1.6
          );
          flash(0.22);
          playChopperSound("wave", soundRef.current);
          break;

        case "crash": {
          burst(30, "debris", 270);
          burst(14, "smoke", 100);
          shake(14);
          flash(0.9);

          const beatBest = state.score > bestRef.current;
          if (beatBest) {
            bestRef.current = state.score;
            newBestRef.current = true;
            writeStoredNumber(CHOPPER_BEST_KEY, state.score);
          }

          runsRef.current += 1;
          writeStoredNumber(CHOPPER_RUNS_KEY, runsRef.current);

          if (state.bestStreak > bestComboRef.current) {
            bestComboRef.current = state.bestStreak;
            writeStoredNumber(CHOPPER_BEST_COMBO_KEY, state.bestStreak);
          }

          playChopperSound(
            beatBest ? "record" : "crash",
            soundRef.current
          );
          setAnnouncement(
            `${beatBest ? "New best. " : ""}Crashed with a score of ${
              state.score
            }. Best ${bestRef.current}.`
          );
          break;
        }
      }
    }
  }, []);

  const beginFlight = useCallback(() => {
    const state = stateRef.current;
    const effects = effectsRef.current;
    if (!state) return;

    startRun(state);

    if (effects) {
      effects.particles = [];
      effects.shake = 0;
      effects.flash = 0;
      effects.toast = null;
    }

    newBestRef.current = false;
    publishHud();
    setAnnouncement(
      "Flight started. Press space or tap to climb. Collect five cores for a shield."
    );
    playChopperSound("start", soundRef.current);
    stageRef.current?.focus({ preventScroll: true });
  }, [publishHud]);

  const togglePause = useCallback(() => {
    const state = stateRef.current;
    if (!state) return;

    toggleChopperPause(state);
    publishHud();
    setAnnouncement(
      state.phase === "paused" ? "Flight paused." : "Flight resumed."
    );
  }, [publishHud]);

  const toggleSound = useCallback(() => {
    setSoundOn((current) => {
      const next = !current;
      soundRef.current = next;
      writeStoredSound(next);
      setAnnouncement(next ? "Game sound on." : "Game sound muted.");
      return next;
    });
  }, []);

  const pauseFromButton = useCallback(() => {
    const state = stateRef.current;
    if (!state) return;
    if (state.phase !== "playing" && state.phase !== "paused") return;
    togglePause();
  }, [togglePause]);

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      const target = event.target as HTMLElement;
      if (target.closest("button")) return;

      const state = stateRef.current;
      if (!state) return;

      if (state.phase === "ready" || state.phase === "crashed") {
        beginFlight();
        return;
      }

      if (state.phase === "paused") return;

      if (flapChopper(state)) {
        playChopperSound("flap", soundRef.current);
      }

      stageRef.current?.focus({ preventScroll: true });
    },
    [beginFlight]
  );

  const handleOverlayStart = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      event.stopPropagation();
      const target = event.target as HTMLElement;
      if (target.closest("button")) return;
      beginFlight();
    },
    [beginFlight]
  );

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement;
      if (target.closest("button")) return;

      const key = event.key;
      const state = stateRef.current;
      if (!state) return;

      if (key === " " || key === "ArrowUp") {
        event.preventDefault();

        if (state.phase === "ready" || state.phase === "crashed") {
          beginFlight();
          return;
        }

        if (state.phase === "paused") {
          togglePause();
          return;
        }

        if (flapChopper(state)) {
          playChopperSound("flap", soundRef.current);
        }
        return;
      }

      if (key === "p" || key === "P" || key === "Escape") {
        event.preventDefault();
        togglePause();
        return;
      }

      if (key === "m" || key === "M") {
        event.preventDefault();
        toggleSound();
      }
    },
    [beginFlight, togglePause, toggleSound]
  );

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const rect = stage.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);

    const state = createChopperState({ width, height });
    const effects = createEffects(width, height);
    stateRef.current = state;
    effectsRef.current = effects;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let active = true;
    let frame = 0;
    let last = performance.now();
    let accumulator = 0;
    const fixedStep = 1 / 120;

    const syncCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.max(1, Math.round(stage.clientWidth * dpr));
      const pixelHeight = Math.max(1, Math.round(stage.clientHeight * dpr));

      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    };

    syncCanvas();
    publishHud();

    const context = canvas.getContext("2d");

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      const nextWidth = entry.contentRect.width;
      const nextHeight = entry.contentRect.height;
      if (nextWidth < 12 || nextHeight < 12) return;

      resizeChopperState(state, nextWidth, nextHeight);
      resizeEffects(effects, nextWidth, nextHeight);
      syncCanvas();
      publishHud();
    });

    resizeObserver.observe(stage);

    const loop = (now: number) => {
      if (!active) return;

      const delta = Math.min(
        0.05,
        Math.max(0, (now - last) / 1000)
      );
      last = now;

      if (context) {
        updateEffects(
          effects,
          delta,
          state,
          stage.clientWidth,
          stage.clientHeight
        );

        if (state.phase === "playing") {
          accumulator = Math.min(accumulator + delta, 0.2);

          while (accumulator >= fixedStep) {
            stepChopper(state, fixedStep);
            accumulator -= fixedStep;
          }

          drainEvents();
          publishHud();
        } else {
          accumulator = 0;
        }

        if (!paletteRef.current) {
          paletteRef.current = readChopperPalette();
        }

        renderChopper(
          context,
          state,
          effects,
          paletteRef.current,
          dpr
        );
      }

      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
    };
  }, [drainEvents, publishHud]);

  useEffect(() => {
    const refreshPalette = () => {
      paletteRef.current = readChopperPalette();
    };

    refreshPalette();

    const observer = new MutationObserver(refreshPalette);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const applyPreference = () => {
      reduceMotionRef.current = Boolean(media?.matches);
    };

    applyPreference();
    media?.addEventListener?.("change", applyPreference);

    return () => media?.removeEventListener?.("change", applyPreference);
  }, []);

  useEffect(() => {
    const pauseForModal = () => {
      const state = stateRef.current;
      if (state?.phase !== "playing") return;

      state.phase = "paused";
      publishHud();
      setAnnouncement("Flight paused while a dialog is open.");
    };

    const handleVisibility = () => {
      if (document.hidden) pauseForModal();
    };

    window.addEventListener("portfolio:modal-open", pauseForModal);
    window.addEventListener("blur", pauseForModal);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("portfolio:modal-open", pauseForModal);
      window.removeEventListener("blur", pauseForModal);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [publishHud]);

  return (
    <section className="chopper-game" aria-label="Chopper mini-game">
      <header className="chopper-bar">
        <div className="chopper-brand">
          <span className="chopper-eyebrow">~/chopper</span>
          <span className={`chopper-phase is-${hud.phase}`}>
            <i aria-hidden="true" />
            {PHASE_LABEL[hud.phase]}
          </span>
        </div>

        <div className="chopper-readouts">
          <span className="chopper-readout">
            <em>Score</em>
            <strong>{pad(hud.score)}</strong>
          </span>
          <span className="chopper-readout">
            <em>Best</em>
            <strong>{pad(hud.best)}</strong>
          </span>
        </div>

        <div className="chopper-actions">
          <button
            type="button"
            className="chopper-icon-button"
            onClick={pauseFromButton}
            disabled={hud.phase !== "playing" && hud.phase !== "paused"}
            aria-label={
              hud.phase === "paused" ? "Resume flight" : "Pause flight"
            }
          >
            {hud.phase === "paused" ? (
              <Play size={18} aria-hidden="true" />
            ) : (
              <Pause size={18} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className="chopper-icon-button"
            onClick={toggleSound}
            aria-label={soundOn ? "Mute game sound" : "Enable game sound"}
            aria-pressed={soundOn}
          >
            {soundOn ? (
              <Volume2 size={18} aria-hidden="true" />
            ) : (
              <VolumeX size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <div
        className="chopper-stage"
        ref={stageRef}
        tabIndex={0}
        role="application"
        aria-label="Chopper mini-game. Space or Arrow Up to climb. P to pause. M to mute."
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        onContextMenu={(event) => event.preventDefault()}
      >
        <canvas
          ref={canvasRef}
          className="chopper-canvas"
          aria-hidden="true"
        />
        <div className="chopper-scanlines" aria-hidden="true" />
        <span className="sr-only" aria-live="polite">
          {announcement}
        </span>

        {hud.phase === "ready" && (
          <div
            className="chopper-overlay"
            onPointerDown={handleOverlayStart}
          >
            <div className="chopper-panel">
              <span className="chopper-panel-eyebrow">
                Flight protocol // 01
              </span>
              <h2>CHOPPER</h2>
              <p>
                Climb through the gap, collect data cores, and keep the
                airframe in one piece.
              </p>

              <dl className="chopper-brief">
                <div>
                  <dt>Controls</dt>
                  <dd>Space / ↑ / Tap</dd>
                </div>
                <div>
                  <dt>Best</dt>
                  <dd>{pad(hud.best)}</dd>
                </div>
                <div>
                  <dt>Runs</dt>
                  <dd>{pad(hud.runs)}</dd>
                </div>
              </dl>

              <button
                type="button"
                className="chopper-primary is-warm"
                onClick={beginFlight}
              >
                Start flight
              </button>
              <span className="chopper-panel-hint">
                Five cores charge a shield. Shields absorb one impact.
              </span>
            </div>
          </div>
        )}

        {hud.phase === "paused" && (
          <div
            className="chopper-overlay is-paused"
            onPointerDown={(event) => event.stopPropagation()}
          >
            <div className="chopper-panel">
              <span className="chopper-panel-eyebrow">Flight paused</span>
              <h2>HOLDING</h2>
              <p>The pylons will wait. Take a breath.</p>
              <div className="chopper-panel-actions">
                <button
                  type="button"
                  className="chopper-primary"
                  onClick={togglePause}
                >
                  Resume
                </button>
                <button
                  type="button"
                  className="chopper-secondary"
                  onClick={beginFlight}
                >
                  Restart
                </button>
              </div>
            </div>
          </div>
        )}

        {hud.phase === "crashed" && (
          <div
            className="chopper-overlay is-crashed"
            onPointerDown={handleOverlayStart}
          >
            <div className="chopper-panel">
              <span className="chopper-panel-eyebrow">Signal lost</span>
              <h2>CRASHED</h2>

              {hud.newBest && (
                <span className="chopper-record">New best run</span>
              )}

              <div className="chopper-result">
                <div>
                  <em>Score</em>
                  <strong>{pad(hud.score)}</strong>
                </div>
                <div>
                  <em>Best</em>
                  <strong>{pad(hud.best)}</strong>
                </div>
              </div>

              <dl className="chopper-brief">
                <div>
                  <dt>Gates</dt>
                  <dd>{padTwo(hud.gates)}</dd>
                </div>
                <div>
                  <dt>Best combo</dt>
                  <dd>x{hud.bestCombo}</dd>
                </div>
                <div>
                  <dt>Cores</dt>
                  <dd>{padTwo(hud.cores)}</dd>
                </div>
              </dl>

              <button
                type="button"
                className="chopper-primary is-warm"
                onClick={beginFlight}
              >
                Retry flight
              </button>
              <span className="chopper-panel-hint">
                Press Space or tap the panel to fly again.
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ChopperGame;
