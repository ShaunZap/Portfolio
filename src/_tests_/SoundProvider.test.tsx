import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SoundProvider from "../components/sub-components/SoundProvider";
import { useSound } from "../components/sub-components/sound-context";

const start = vi.fn();
const stop = vi.fn();

class MockAudioContext {
  state = "running";
  currentTime = 0;
  destination = {};

  createOscillator() {
    return {
      type: "",
      frequency: {
        setValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
      start,
      stop,
    };
  }

  createGain() {
    return {
      gain: {
        setValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
    };
  }

  resume() {
    return Promise.resolve();
  }
}

const SoundProbe = () => {
  const { enabled, toggle } = useSound();

  return (
    <div>
      <span data-testid="sound-state">{enabled ? "on" : "off"}</span>
      <button type="button" onClick={toggle}>
        Toggle sound
      </button>
      <a href="/projects" onClick={(event) => event.preventDefault()}>
        Projects link
      </a>
      <button type="button" disabled>
        Disabled action
      </button>
    </div>
  );
};

const renderProbe = () =>
  render(
    <SoundProvider>
      <SoundProbe />
    </SoundProvider>
  );

describe("SoundProvider", () => {
  beforeEach(() => {
    localStorage.clear();
    start.mockClear();
    stop.mockClear();
    vi.stubGlobal("AudioContext", MockAudioContext);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("plays a tick for enabled interactive elements", () => {
    renderProbe();

    fireEvent.click(screen.getByRole("link", { name: "Projects link" }));
    expect(start).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Disabled action" }));
    expect(start).toHaveBeenCalledTimes(1);
  });

  it("stops playing after muting and persists the preference", () => {
    renderProbe();

    fireEvent.click(screen.getByRole("button", { name: "Toggle sound" }));

    expect(screen.getByTestId("sound-state")).toHaveTextContent("off");
    expect(localStorage.getItem("portfolio-interface-sound")).toBe("off");

    const callsAfterMute = start.mock.calls.length;
    fireEvent.click(screen.getByRole("link", { name: "Projects link" }));
    expect(start).toHaveBeenCalledTimes(callsAfterMute);
  });

  it("restores a muted preference from storage", () => {
    localStorage.setItem("portfolio-interface-sound", "off");
    renderProbe();

    expect(screen.getByTestId("sound-state")).toHaveTextContent("off");

    fireEvent.click(screen.getByRole("link", { name: "Projects link" }));
    expect(start).not.toHaveBeenCalled();
  });

  it("exits safely when AudioContext is unavailable", () => {
    vi.unstubAllGlobals();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete (window as any).AudioContext;

    renderProbe();

    expect(() =>
      fireEvent.click(screen.getByRole("link", { name: "Projects link" }))
    ).not.toThrow();
    expect(start).not.toHaveBeenCalled();
  });
});
