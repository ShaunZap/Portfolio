import { useCallback, useEffect, useRef, useState } from "react";
import "../../styles/SplashScreen.css";

type BootTone = "prompt" | "meta" | "ready";

type BootLine = {
  at: number;
  label: string;
  status?: string;
  tone?: BootTone;
};

const BOOT_LINES: BootLine[] = [
  { at: 0, label: "visitor@shaun:~$ npm run boot", tone: "prompt" },
  { at: 5, label: "> portfolio@0.0.0 boot", tone: "meta" },
  { at: 10, label: "> node scripts/boot.mjs --target=portfolio", tone: "meta" },
  { at: 18, label: "[ 1/7 ] resolving toolchain", status: "OK" },
  { at: 29, label: "[ 2/7 ] mounting /dev/projects", status: "OK" },
  { at: 40, label: "[ 3/7 ] loading design tokens", status: "OK" },
  { at: 51, label: "[ 4/7 ] starting motion daemon", status: "OK" },
  { at: 62, label: "[ 5/7 ] linking github telemetry", status: "OK" },
  { at: 73, label: "[ 6/7 ] warming audio subsystem", status: "OK" },
  { at: 84, label: "[ 7/7 ] hydrating interface", status: "OK" },
  { at: 96, label: "ready. launching interface...", tone: "ready" },
];

const TICK_MS = 50;
const PHASE_ONE_MS = 2200;
const HOLD_MS = 350;
const PHASE_TWO_MS = 400;
const PHASE_ONE_PROGRESS = 92;
const EXIT_MS = 320;

function progressAt(elapsed: number, fontsReady: boolean): number {
  if (elapsed <= PHASE_ONE_MS) {
    return (elapsed / PHASE_ONE_MS) * PHASE_ONE_PROGRESS;
  }

  const afterPhaseOne = elapsed - PHASE_ONE_MS;

  if (!fontsReady && afterPhaseOne < HOLD_MS) {
    return PHASE_ONE_PROGRESS;
  }

  const releaseAt = fontsReady ? PHASE_ONE_MS : PHASE_ONE_MS + HOLD_MS;
  const phaseTwoElapsed = Math.max(0, elapsed - releaseAt);

  return Math.min(
    100,
    PHASE_ONE_PROGRESS +
      (phaseTwoElapsed / PHASE_TWO_MS) * (100 - PHASE_ONE_PROGRESS)
  );
}

type SplashScreenProps = {
  onComplete: () => void;
};

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const fontsReadyRef = useRef(
    typeof document === "undefined" || !document.fonts
  );
  const doneRef = useRef(false);
  const intervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;

    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setProgress(100);
    setExiting(true);
    timeoutRef.current = window.setTimeout(() => onComplete(), EXIT_MS);
  }, [onComplete]);

  useEffect(() => {
    document.documentElement.classList.add("is-booting");

    return () => document.documentElement.classList.remove("is-booting");
  }, []);

  useEffect(() => {
    const fonts = typeof document === "undefined" ? undefined : document.fonts;

    if (!fonts?.ready) {
      fontsReadyRef.current = true;
      return;
    }

    let cancelled = false;

    fonts.ready
      .then(() => {
        if (!cancelled) fontsReadyRef.current = true;
      })
      .catch(() => {
        fontsReadyRef.current = true;
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const startedAt = Date.now();

    intervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const next = progressAt(elapsed, fontsReadyRef.current);

      setProgress((current) => {
        const rounded = Math.min(100, Math.round(next));
        return rounded === current ? current : rounded;
      });

      if (next >= 100) finish();
    }, TICK_MS);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [finish]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        finish();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [finish]);

  const visibleLines = BOOT_LINES.filter((line) => progress >= line.at);
  const percent = `${Math.min(100, progress)}`.padStart(3, "0");

  return (
    <div
      className={`splash${exiting ? " is-exiting" : ""}`}
      data-testid="splash-screen"
    >
      <p className="sr-only" role="status">
        Booting portfolio
      </p>

      <div className="splash-panel">
        <div className="splash-titlebar" aria-hidden="true">
          <span className="splash-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="splash-title">~/boot</span>
          <span className="splash-title-meta">visitor@shaun</span>
        </div>

        <div className="splash-screen">
          <div className="splash-log" aria-hidden="true">
            {visibleLines.map((line) => (
              <span
                key={`${line.at}-${line.label}`}
                className={`splash-line${line.tone ? ` is-${line.tone}` : ""}`}
              >
                <span className="splash-line-label">{line.label}</span>
                {line.status && (
                  <>
                    <span className="splash-line-leader" />
                    <span className="splash-line-status">{line.status}</span>
                  </>
                )}
              </span>
            ))}
            <span className="splash-cursor" />
          </div>

          <div className="splash-progress-row">
            <span className="splash-progress-label" aria-hidden="true">
              boot
            </span>
            <div
              className="splash-progress"
              role="progressbar"
              aria-label="Boot progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <span
                className="splash-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="splash-percent" aria-hidden="true">
              {percent}%
            </span>
          </div>
        </div>

        <div className="splash-footer">
          <span className="splash-hint" aria-hidden="true">
            esc to skip
          </span>
          <button type="button" className="splash-skip" onClick={finish}>
            Skip intro
          </button>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
