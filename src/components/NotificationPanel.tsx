import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import "../styles/NotificationPanel.css";
import ThemeSwitcher from "./sub-components/ThemeSwitcher";
import LocalTime from "./sub-components/LocalTime";
import WhatsNew from "./sub-components/WhatsNew";
import SoundToggle from "./sub-components/SoundToggle";
import MusicMiniPlayer from "./sub-components/MusicMiniPlayer";

type NotificationPanelProps = {
  onOpenCommandPalette?: () => void;
};

const NotificationPanel = ({
  onOpenCommandPalette,
}: NotificationPanelProps) => {
  return (
    <div className="panel-container">
      <Link to="/" className="titlelogo">
        <span className="logo-prefix">~/</span>
        Shaun Barreto
        <span className="logo-cursor" aria-hidden="true" />
      </Link>

      <div
        className="header-status"
        aria-label="Open to work and available for freelance"
      >
        <span className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span className="status-text">
            <span className="status-long">Open to work</span>
            <span className="status-short" aria-hidden="true">
              Open
            </span>
          </span>
        </span>
        <span className="status-pill is-quiet">
          <span className="status-text">Freelance</span>
        </span>
      </div>

      <div className="right-container">
        <MusicMiniPlayer />
        <LocalTime />
        <button
          type="button"
          className="command-trigger"
          onClick={onOpenCommandPalette}
          aria-label="Open command palette"
          aria-keyshortcuts="Meta+K Control+K"
        >
          <Search size={18} strokeWidth={1.5} aria-hidden="true" />
          <span className="command-trigger-label">Search</span>
          <kbd>⌘K</kbd>
        </button>
        <WhatsNew />
        <SoundToggle />
        <ThemeSwitcher />
      </div>
    </div>
  );
};

export default NotificationPanel;
