import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import SplashScreen from "../components/sub-components/SplashScreen";

describe("SplashScreen", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.documentElement.classList.remove("is-booting");
  });

  it("reveals the boot log, fills the progress bar, and completes", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();

    render(<SplashScreen onComplete={onComplete} />);

    expect(screen.getByTestId("splash-screen")).toBeInTheDocument();
    expect(screen.getByText(/npm run boot/)).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "0"
    );

    act(() => {
      vi.advanceTimersByTime(1200);
    });

    expect(screen.getByText(/resolving toolchain/)).toBeInTheDocument();
    expect(
      Number(screen.getByRole("progressbar").getAttribute("aria-valuenow"))
    ).toBeGreaterThan(0);

    act(() => {
      vi.advanceTimersByTime(2400);
    });

    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "100"
    );
    expect(screen.getByText(/launching interface/)).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("exits when the skip button is pressed", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();

    render(<SplashScreen onComplete={onComplete} />);

    fireEvent.click(screen.getByRole("button", { name: "Skip intro" }));

    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "100"
    );
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("exits on Escape", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();

    render(<SplashScreen onComplete={onComplete} />);

    fireEvent.keyDown(window, { key: "Escape" });

    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("locks page scrolling only while mounted", () => {
    const onComplete = vi.fn();
    const { unmount } = render(<SplashScreen onComplete={onComplete} />);

    expect(document.documentElement).toHaveClass("is-booting");

    unmount();

    expect(document.documentElement).not.toHaveClass("is-booting");
  });
});
