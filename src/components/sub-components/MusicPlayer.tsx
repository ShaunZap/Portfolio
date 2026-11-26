import {
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useMusic } from "./music-context";
import "../../styles/MusicPlayer.css";

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";

  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const remainder = whole % 60;

  return `${minutes}:${String(remainder).padStart(2, "0")}`;
};

const MusicPlayer = () => {
  const {
    tracks,
    index,
    track,
    playing,
    volume,
    muted,
    currentTime,
    duration,
    error,
    toggle,
    next,
    previous,
    selectTrack,
    seek,
    changeVolume,
    toggleMute,
  } = useMusic();

  const VolumeIcon =
    muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <section className="music-player" aria-label="Music player">
      <header className="music-head">
        <span className="music-eyebrow">~/now-playing</span>
        <div className="music-volume">
          <button
            type="button"
            className="music-volume-button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute music" : "Mute music"}
            aria-pressed={!muted}
          >
            <VolumeIcon size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            aria-label="Music volume"
            onChange={(event) => changeVolume(Number(event.target.value))}
          />
        </div>
        <span className="music-count">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(tracks.length).padStart(2, "0")}
        </span>
      </header>

      <div className={`music-body${playing ? " is-playing" : ""}`}>
        <div className="music-art" aria-hidden="true">
          <Music2 size={21} strokeWidth={1.4} />
          <span className="music-bars">
            <span />
            <span />
            <span />
            <span />
            <span />
          </span>
        </div>

        <div className="music-info">
          <strong className="music-title" title={track.title}>
            {track.title}
          </strong>
          <span className={`music-artist${error ? " is-error" : ""}`}>
            {error ?? track.artist}
          </span>

          <div className="music-progress-row">
            <span>{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={1}
              value={Math.min(currentTime, duration || 0)}
              aria-label="Seek through track"
              disabled={!duration}
              onChange={(event) => seek(Number(event.target.value))}
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="music-controls">
          <button
            type="button"
            className="music-control"
            onClick={previous}
            aria-label="Previous track"
          >
            <SkipBack size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="music-control is-play"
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
            className="music-control"
            onClick={next}
            aria-label="Next track"
          >
            <SkipForward size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="music-queue" aria-label="Track queue">
        {tracks.map((item, trackIndex) => (
          <button
            key={item.id}
            type="button"
            className={`music-track${
              trackIndex === index ? " is-active" : ""
            }`}
            onClick={() => selectTrack(trackIndex, true)}
            aria-label={`Play ${item.title} by ${item.artist}`}
            aria-current={trackIndex === index ? "true" : undefined}
            title={`${item.title} — ${item.artist}`}
          >
            {String(trackIndex + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
    </section>
  );
};

export default MusicPlayer;
