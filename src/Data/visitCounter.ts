const ABACUS_BASE = "https://abacus.jasoncameron.dev";
const VISIT_NAMESPACE = "portfolio-seven-omega-20.vercel.app";
const VISIT_KEY = "visits";
const SESSION_KEY = "portfolio-visit-counted-v1";

type CounterPayload = {
  value?: unknown;
};

let pending: Promise<number | null> | null = null;

function hasCountedThisSession(): boolean {
  if (typeof window === "undefined") return false;

  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markCounted(): void {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Storage can be unavailable; the counter still renders for this load.
  }
}

/**
 * Counts one visit per browser session, then reads the current total on later
 * loads. The module-level promise dedupes React StrictMode's double mount.
 * Returns null when the counter service is unreachable so the footer can hide
 * the readout instead of showing a broken number.
 */
export function loadVisitCount(): Promise<number | null> {
  if (pending) return pending;

  const mode = hasCountedThisSession() ? "get" : "hit";
  const url = `${ABACUS_BASE}/${mode}/${VISIT_NAMESPACE}/${VISIT_KEY}`;
  let request: Promise<Response>;

  try {
    request = fetch(url, {
      headers: { Accept: "application/json" },
    });
  } catch {
    return Promise.resolve(null);
  }

  pending = request
    .then((response) => (response.ok ? response.json() : null))
    .then((payload: CounterPayload | null) => {
      const value = Number(payload?.value);

      if (!Number.isFinite(value) || value < 0) return null;
      if (mode === "hit") markCounted();

      return value;
    })
    .catch(() => null)
    .finally(() => {
      pending = null;
    });

  return pending;
}

/** Test helper: drop any in-flight request so each test starts clean. */
export function resetVisitCounter(): void {
  pending = null;
}
