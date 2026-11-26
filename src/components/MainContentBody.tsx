import Sections from "./Sections";
import MusicPlayer from "./sub-components/MusicPlayer";
import GitHubPanel from "./sub-components/GitHubPanel";
import ChopperGame from "./sub-components/ChopperGame";
import "../styles/MainContentStyle.css";

function MainContentBody() {
  return (
    <div className="main-content-layout">
      <div className="github-component">
        <GitHubPanel />
      </div>
      <div className="game-component">
        <ChopperGame />
      </div>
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
