import Sections from "./Sections";
import NowSection from "./sub-components/NowSection";
import GitHubPanel from "./sub-components/GitHubPanel";
import FlappyBird from "./sub-components/FlappyBird";
import "../styles/MainContentStyle.css";

function MainContentBody() {
  return (
    <div className="main-content-layout">
      <div className="github-component">
        <GitHubPanel />
      </div>
      <div className="game-component">
        <FlappyBird />
      </div>
      <div className="sections-component">
        <Sections />
      </div>
      <div className="now-section-component">
        <NowSection />
      </div>
    </div>
  );
}

export default MainContentBody;
