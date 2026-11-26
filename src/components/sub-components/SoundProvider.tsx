import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SoundContext } from "./sound-context";

const STORAGE_KEY = "portfolio-interface-sound";

const readSoundPreference = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
};

const persistSoundPreference = (enabled: boolean) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Storage can be unavailable; the preference then lasts for the session.
  }
};

const SoundProvider = ({ children }: { children: React.ReactNode }) => {
  const [enabled, setEnabledState] = useState(readSoundPreference);
  const enabledRef = useRef(enabled);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  const playClick = useCallback(() => {
    if (!enabledRef.current || typeof window === "undefined") return;

    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return;

    try {
      const context = (audioContextRef.current ??= new AudioContextClass());

      if (context.state === "suspended") {
        void context.resume().catch(() => undefined);
      }

      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(760 + Math.random() * 60, now);
      oscillator.frequency.exponentialRampToValueAtTime(520, now + 0.045);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.06);
    } catch {
      // Audio is enhancement only; never let it break an interaction.
    }
  }, []);

  const setEnabled = useCallback(
    (next: boolean) => {
      enabledRef.current = next;
      setEnabledState(next);
      persistSoundPreference(next);

      if (next) playClick();
    },
    [playClick]
  );

  const toggle = useCallback(() => {
    setEnabled(!enabledRef.current);
  }, [setEnabled]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!enabledRef.current) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const interactive = target.closest<HTMLElement>(
        'button, a[href], [role="button"], [role="tab"], [role="option"], summary, input[type="checkbox"], input[type="radio"]'
      );

      if (!interactive) return;
      if (
        interactive.matches(
          ':disabled, [aria-disabled="true"], [data-sound="off"]'
        )
      ) {
        return;
      }

      playClick();
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [playClick]);

  const value = useMemo(
    () => ({ enabled, setEnabled, toggle, playClick }),
    [enabled, setEnabled, toggle, playClick]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
};

export default SoundProvider;
