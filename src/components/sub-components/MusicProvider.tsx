import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { tracks } from "../../Data/music";
import { MusicContext, type MusicContextValue } from "./music-context";

const VOLUME_KEY = "portfolio-music-volume";
const TRACK_KEY = "portfolio-music-track";
const MUTED_KEY = "portfolio-music-muted";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const readVolume = () => {
  try {
    const raw = window.localStorage.getItem(VOLUME_KEY);
    if (raw === null) return 0.35;

    const stored = Number(raw);
    return Number.isFinite(stored) ? clamp(stored, 0, 1) : 0.35;
  } catch {
    return 0.35;
  }
};

const readTrackIndex = () => {
  try {
    const stored = Number(window.localStorage.getItem(TRACK_KEY));
    return Number.isInteger(stored) ? clamp(stored, 0, tracks.length - 1) : 0;
  } catch {
    return 0;
  }
};

const readMuted = () => {
  try {
    return window.localStorage.getItem(MUTED_KEY) === "true";
  } catch {
    return false;
  }
};

type MusicProviderProps = {
  children: ReactNode;
};

const MusicProvider = ({ children }: MusicProviderProps) => {
  const [index, setIndex] = useState(readTrackIndex);
  const [playing, setPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [volume, setVolume] = useState(readVolume);
  const [muted, setMuted] = useState(readMuted);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const pendingPlayRef = useRef(false);

  const track = tracks[index];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    audio.muted = muted;

    try {
      window.localStorage.setItem(VOLUME_KEY, String(volume));
      window.localStorage.setItem(MUTED_KEY, String(muted));
    } catch {
      // Preferences are nice-to-have.
    }
  }, [volume, muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    setCurrentTime(0);
    setDuration(0);
    setError(null);

    if (!pendingPlayRef.current) return;

    pendingPlayRef.current = false;
    const start = () => {
      void audio.play().catch(() => {
        setPlaying(false);
        setError("Playback was blocked. Press play again.");
      });
    };

    if (audio.readyState >= 2) {
      start();
      return;
    }

    audio.addEventListener("canplay", start, { once: true });
    return () => audio.removeEventListener("canplay", start);
  }, [index]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setHasStarted(true);
    setError(null);
    void audio.play().catch(() => {
      setPlaying(false);
      setError("Playback was blocked. Press play again.");
    });
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      play();
    } else {
      pause();
    }
  }, [play, pause]);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    setCurrentTime(0);
    setPlaying(false);
    setHasStarted(true);
  }, []);

  const selectTrack = useCallback(
    (nextIndex: number, autoplay = true) => {
      const next = clamp(nextIndex, 0, tracks.length - 1);

      try {
        window.localStorage.setItem(TRACK_KEY, String(next));
      } catch {
        // Ignore storage failures.
      }

      if (next === index) {
        if (autoplay) play();
        else pause();
        return;
      }

      pendingPlayRef.current = autoplay;
      if (autoplay) setHasStarted(true);
      setPlaying(false);
      setIndex(next);
    },
    [index, play, pause]
  );

  const next = useCallback(() => {
    selectTrack((index + 1) % tracks.length, playing);
  }, [index, playing, selectTrack]);

  const previous = useCallback(() => {
    selectTrack((index - 1 + tracks.length) % tracks.length, playing);
  }, [index, playing, selectTrack]);

  const seek = useCallback((value: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;

    audio.currentTime = value;
    setCurrentTime(value);
  }, []);

  const changeVolume = useCallback((value: number) => {
    setVolume(value);
    if (value > 0) setMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((current) => !current);
  }, []);

  useEffect(() => {
    if (!("mediaSession" in navigator)) return;

    if (typeof MediaMetadata !== "undefined") {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: track.album,
      });
    }

    const handlers: Array<
      [MediaSessionAction, MediaSessionActionHandler | null]
    > = [
      ["play", play],
      ["pause", pause],
      ["nexttrack", next],
      ["previoustrack", previous],
      ["stop", stop],
    ];

    handlers.forEach(([action, handler]) => {
      try {
        navigator.mediaSession.setActionHandler(action, handler);
      } catch {
        // Not every action is supported in every browser.
      }
    });

    return () => {
      handlers.forEach(([action]) => {
        try {
          navigator.mediaSession.setActionHandler(action, null);
        } catch {
          // Ignore unsupported actions on cleanup.
        }
      });
    };
  }, [
    next,
    pause,
    play,
    previous,
    stop,
    track.album,
    track.artist,
    track.title,
  ]);

  const value: MusicContextValue = {
    tracks,
    index,
    track,
    playing,
    hasStarted,
    volume,
    muted,
    currentTime,
    duration,
    error,
    play,
    pause,
    toggle,
    stop,
    next,
    previous,
    selectTrack,
    seek,
    changeVolume,
    toggleMute,
  };

  return (
    <MusicContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={(event) => {
          if (Number.isFinite(event.currentTarget.duration)) {
            setDuration(event.currentTarget.duration);
          }
        }}
        onEnded={() => selectTrack((index + 1) % tracks.length, true)}
        onError={() => {
          setPlaying(false);
          setError("Audio file unavailable.");
        }}
      />
    </MusicContext.Provider>
  );
};

export default MusicProvider;
