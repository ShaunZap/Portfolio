import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  X,
} from "lucide-react";
import { useMusicOptional } from "./music-context";
import "../../styles/MusicMiniPlayer.css";

const MusicMiniPlayer = () => {
  const music = useMusicOptional();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (!music || !music.hasStarted || location.pathname === "/") {
    return null;
  }

  const { track, playing, toggle, stop, next, previous } = music;

  return (
    <div className="music-mini" ref={containerRef}>
      <button
        type="button"
        className={`header-icon-button music-mini-trigger${
          playing ? " is-playing" : ""
        }`}
        onClick={() => setOpen((current) => !current)}
        aria-label="Music controls"
        aria-haspopup="dialog"
        aria-expanded={open}
        title={playing ? `Playing ${track.title}` : `Paused: ${track.title}`}
      >
        <Music2 size={19} strokeWidth={1.5} aria-hidden="true" />
        {playing && <span className="music-mini-dot" aria-hidden="true" />}
      </button>

      {open && (
        <div
          className="music-mini-panel"
          role="dialog"
          aria-label="Music controls"
        >
          <div className="music-mini-head">
            <span className="music-mini-eyebrow">Now playing</span>
            <button
              type="button"
              className="music-mini-close"
              onClick={() => setOpen(false)}
              aria-label="Close music controls"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="music-mini-track">
            <strong>{track.title}</strong>
            <span>{track.artist}</span>
          </div>

          <div className="music-mini-actions">
            <button
              type="button"
              className="music-mini-button"
              onClick={previous}
              aria-label="Previous track"
            >
              <SkipBack size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="music-mini-button is-play"
              onClick={toggle}
              aria-label={playing ? "Pause music" : "Play music"}
            >
              {playing ? (
                <Pause size={19} aria-hidden="true" />
              ) : (
                <Play size={19} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              className="music-mini-button"
              onClick={next}
              aria-label="Next track"
            >
              <SkipForward size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="music-mini-button is-stop"
              onClick={() => {
                stop();
                setOpen(false);
              }}
              aria-label="Stop music"
            >
              <Square size={16} aria-hidden="true" />
            </button>
          </div>

          <p className="music-mini-note">
            Audio keeps playing as you move between pages.
          </p>
        </div>
      )}
    </div>
  );
};

export default MusicMiniPlayer;
