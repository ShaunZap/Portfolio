import { useEffect, useState } from "react";
import Sections from "./Sections";
import MusicPlayer from "./sub-components/MusicPlayer";
import GitHubPanel from "./sub-components/GitHubPanel";
import ChopperGame from "./sub-components/ChopperGame";
import "../styles/MainContentStyle.css";

// Matches the layout breakpoint where the dashboard switches to its stacked
// mobile arrangement. The game is desktop-only to keep the mobile view calm.
const DESKTOP_MEDIA = "(min-width: 901px)";

const isDesktopViewport = () => {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }

  return window.matchMedia(DESKTOP_MEDIA).matches;
};

function MainContentBody() {
  const [showGame, setShowGame] = useState(isDesktopViewport);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;

    const media = window.matchMedia(DESKTOP_MEDIA);
    const sync = () => setShowGame(media.matches);

    sync();
    media.addEventListener?.("change", sync);

    return () => media.removeEventListener?.("change", sync);
  }, []);

  return (
    <div className="main-content-layout">
      <div className="github-component">
        <GitHubPanel />
      </div>
      {showGame && (
        <div className="game-component">
          <ChopperGame />
        </div>
      )}
      <div className="sections-component">
        <Sections />
      </div>
      <div className="music-component">
        <MusicPlayer />
      </div>
    </div>
  );
}

export default MainContentBody;
