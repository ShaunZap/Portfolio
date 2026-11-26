import "@testing-library/jest-dom";

class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin: string = "";
  readonly thresholds: ReadonlyArray<number> = [];

  disconnect() {}
  observe() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
  unobserve() {}
}

class MockResizeObserver implements ResizeObserver {
  disconnect() {}
  observe() {}
  unobserve() {}
}

window.IntersectionObserver =
  MockIntersectionObserver as unknown as typeof IntersectionObserver;
window.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver;

// jsdom does not implement media playback. Keep the provider's effects quiet
// in tests; individual suites can still spy on these methods.
Object.defineProperties(HTMLMediaElement.prototype, {
  load: { configurable: true, writable: true, value: () => {} },
  play: {
    configurable: true,
    writable: true,
    value: () => Promise.resolve(),
  },
  pause: { configurable: true, writable: true, value: () => {} },
});

// jsdom has no canvas implementation. A no-op 2D context lets the game shell
// mount and keeps the render loop harmless during component tests.
const canvasGradient = { addColorStop: () => {} };
const canvasContext = new Proxy<Record<string, unknown>>(
  {},
  {
    get: (target, property) => {
      if (property in target) return target[property as string];

      if (property === "measureText") return () => ({ width: 0 });
      if (
        property === "createLinearGradient" ||
        property === "createRadialGradient" ||
        property === "createPattern"
      ) {
        return () => canvasGradient;
      }
      if (property === "getImageData") return () => ({ data: [] });
      if (property === "canvas") return {};

      return () => {};
    },
    set: (target, property, value) => {
      target[property as string] = value;
      return true;
    },
  }
);

HTMLCanvasElement.prototype.getContext = (() =>
  canvasContext) as unknown as typeof HTMLCanvasElement.prototype.getContext;
