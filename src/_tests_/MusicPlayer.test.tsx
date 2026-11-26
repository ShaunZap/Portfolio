import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import MusicPlayer from "../components/sub-components/MusicPlayer";
import MusicProvider from "../components/sub-components/MusicProvider";
import { tracks } from "../Data/music";

const renderPlayer = () =>
  render(
    <MusicProvider>
      <MusicPlayer />
    </MusicProvider>
  );

describe("MusicPlayer", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the current track, controls, and the full queue", () => {
    renderPlayer();

    expect(screen.getByText(tracks[0].title)).toBeInTheDocument();
    expect(screen.getByText(tracks[0].artist)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Play music" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Previous track" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Next track" })
    ).toBeInTheDocument();

    tracks.forEach((track) => {
      expect(
        screen.getByRole("button", {
          name: `Play ${track.title} by ${track.artist}`,
        })
      ).toBeInTheDocument();
    });
  });

  it("moves between tracks and persists the selection", () => {
    renderPlayer();

    fireEvent.click(screen.getByRole("button", { name: "Next track" }));
    expect(screen.getByText(tracks[1].title)).toBeInTheDocument();
    expect(localStorage.getItem("portfolio-music-track")).toBe("1");

    fireEvent.click(
      screen.getByRole("button", {
        name: `Play ${tracks[2].title} by ${tracks[2].artist}`,
      })
    );
    expect(screen.getByText(tracks[2].title)).toBeInTheDocument();
    expect(localStorage.getItem("portfolio-music-track")).toBe("2");
  });

  it("starts playback when a queued track is selected", () => {
    renderPlayer();

    fireEvent.click(
      screen.getByRole("button", {
        name: `Play ${tracks[1].title} by ${tracks[1].artist}`,
      })
    );

    const audio = document.querySelector("audio");
    expect(audio).not.toBeNull();
    fireEvent(audio as HTMLAudioElement, new Event("canplay"));

    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  it("updates volume and mute preferences", async () => {
    renderPlayer();

    const volume = screen.getByRole("slider", { name: "Music volume" });
    fireEvent.change(volume, { target: { value: "0.8" } });

    await waitFor(() =>
      expect(localStorage.getItem("portfolio-music-volume")).toBe("0.8")
    );

    fireEvent.click(screen.getByRole("button", { name: "Mute music" }));
    expect(
      screen.getByRole("button", { name: "Unmute music" })
    ).toBeInTheDocument();
    expect(localStorage.getItem("portfolio-music-muted")).toBe("true");
  });
});
