import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import MusicMiniPlayer from "../components/sub-components/MusicMiniPlayer";
import MusicProvider from "../components/sub-components/MusicProvider";
import { useMusic } from "../components/sub-components/music-context";
import { tracks } from "../Data/music";

const StartMusic = () => {
  const { play } = useMusic();

  return (
    <button type="button" onClick={play}>
      Start music
    </button>
  );
};

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <MusicProvider>
        <Routes>
          <Route
            path="*"
            element={
              <>
                <MusicMiniPlayer />
                <StartMusic />
              </>
            }
          />
        </Routes>
      </MusicProvider>
    </MemoryRouter>
  );

describe("MusicMiniPlayer", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("stays hidden until playback has started", () => {
    renderAt("/about");

    expect(
      screen.queryByRole("button", { name: "Music controls" })
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Start music" }));

    expect(
      screen.getByRole("button", { name: "Music controls" })
    ).toBeInTheDocument();
  });

  it("stays hidden on the home page where the full player lives", () => {
    renderAt("/");
    fireEvent.click(screen.getByRole("button", { name: "Start music" }));

    expect(
      screen.queryByRole("button", { name: "Music controls" })
    ).not.toBeInTheDocument();
  });

  it("opens playback controls with the current track and can stop", () => {
    renderAt("/experience");
    fireEvent.click(screen.getByRole("button", { name: "Start music" }));

    fireEvent.click(screen.getByRole("button", { name: "Music controls" }));

    const dialog = screen.getByRole("dialog", { name: "Music controls" });
    expect(dialog).toHaveTextContent(tracks[0].title);
    expect(dialog).toHaveTextContent(tracks[0].artist);
    expect(
      screen.getByRole("button", { name: "Previous track" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Next track" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Stop music" })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Stop music" }));

    expect(
      screen.queryByRole("dialog", { name: "Music controls" })
    ).not.toBeInTheDocument();
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
  });
});
