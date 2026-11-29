import { useCallback, useState } from "react";
import Layout from "./Layout";
import SplashScreen from "./components/sub-components/SplashScreen";

const SPLASH_STORAGE_KEY = "portfolio-boot-seen-v1";

type BootOverride = "force" | "skip" | null;

function readBootOverride(): BootOverride {
  if (typeof window === "undefined") return null;

  const value = new URLSearchParams(window.location.search).get("boot");

  if (value === "1") return "force";
  if (value === "0") return "skip";
  return null;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;

  const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  return media?.matches ?? false;
}

function shouldShowSplash(): boolean {
  if (typeof window === "undefined") return false;
  if (prefersReducedMotion()) return false;

  const override = readBootOverride();
  if (override === "skip") return false;
  if (override === "force") return true;

  try {
    return window.sessionStorage.getItem(SPLASH_STORAGE_KEY) !== "seen";
  } catch {
    return true;
  }
}

function App() {
  const [booting, setBooting] = useState(shouldShowSplash);

  const finishBoot = useCallback(() => {
    if (readBootOverride() !== "force") {
      try {
        window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "seen");
      } catch {
        // Storage can be unavailable; the splash then shows next load.
      }
    }

    setBooting(false);
  }, []);

  return (
    <>
      <div
        className="app-shell"
        inert={booting ? true : undefined}
        aria-hidden={booting ? true : undefined}
      >
        <Layout />
      </div>
      {booting && <SplashScreen onComplete={finishBoot} />}
    </>
  );
}

export default App;
