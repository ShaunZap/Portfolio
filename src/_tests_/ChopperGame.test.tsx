import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ChopperGame from "../components/sub-components/ChopperGame";

const renderGame = () => render(<ChopperGame />);

describe("ChopperGame", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal("requestAnimationFrame", vi.fn(() => 1));
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the flight deck and the ready briefing", () => {
    renderGame();

    expect(screen.getByText("~/chopper")).toBeInTheDocument();
    expect(screen.getByText("Ready")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "CHOPPER" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Start flight" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Pause flight" })
    ).toBeDisabled();
    expect(
      screen.getByRole("application", { name: /chopper mini-game/i })
    ).toBeInTheDocument();
    expect(document.querySelector("canvas")).not.toBeNull();
  });

  it("shows a stored best score and run count", () => {
    localStorage.setItem("chopper-best-score", "42");
    localStorage.setItem("chopper-runs", "7");

    renderGame();

    expect(screen.getAllByText("042").length).toBeGreaterThan(0);
    expect(screen.getByText("007")).toBeInTheDocument();
  });

  it("starts a flight and exposes pause and sound controls", () => {
    renderGame();

    fireEvent.click(screen.getByRole("button", { name: "Start flight" }));

    expect(screen.getByText("In flight")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "CHOPPER" })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Pause flight" })
    ).toBeEnabled();
  });

  it("pauses from the header and resumes from the overlay", () => {
    renderGame();
    fireEvent.click(screen.getByRole("button", { name: "Start flight" }));

    fireEvent.click(screen.getByRole("button", { name: "Pause flight" }));

    expect(screen.getByText("Paused")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "HOLDING" })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Resume" }));

    expect(screen.getByText("In flight")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "HOLDING" })
    ).not.toBeInTheDocument();
  });

  it("supports keyboard start, pause, and mute", () => {
    renderGame();
    const stage = screen.getByRole("application", {
      name: /chopper mini-game/i,
    });
    stage.focus();

    fireEvent.keyDown(stage, { key: " " });
    expect(screen.getByText("In flight")).toBeInTheDocument();

    fireEvent.keyDown(stage, { key: "p" });
    expect(screen.getByText("Paused")).toBeInTheDocument();

    fireEvent.keyDown(stage, { key: "m" });
    expect(localStorage.getItem("chopper-sound")).toBe("on");
  });

  it("pauses when a dialog opens or the window loses focus", () => {
    renderGame();
    fireEvent.click(screen.getByRole("button", { name: "Start flight" }));
    expect(screen.getByText("In flight")).toBeInTheDocument();

    act(() => {
      window.dispatchEvent(new Event("portfolio:modal-open"));
    });
    expect(screen.getByText("Paused")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Resume" }));
    expect(screen.getByText("In flight")).toBeInTheDocument();

    act(() => {
      window.dispatchEvent(new Event("blur"));
    });
    expect(screen.getByText("Paused")).toBeInTheDocument();
  });

  it("persists the game sound preference", () => {
    renderGame();

    const soundButton = screen.getByRole("button", {
      name: "Enable game sound",
    });
    fireEvent.click(soundButton);

    expect(
      screen.getByRole("button", { name: "Mute game sound" })
    ).toHaveAttribute("aria-pressed", "true");
    expect(localStorage.getItem("chopper-sound")).toBe("on");
  });
});
