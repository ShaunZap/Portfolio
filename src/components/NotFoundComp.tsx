import { Link } from "react-router-dom";
import { ArrowLeft, FolderKanban } from "lucide-react";
import "../styles/NotFound.css";

const NotFoundComp = () => (
  <div className="not-found">
    <span className="not-found-eyebrow">~/404</span>
    <h1>Page not found</h1>
    <p>
      This route doesn&apos;t exist. It may have moved, or the link might be
      out of date.
    </p>
    <div className="not-found-actions">
      <Link className="is-primary" to="/">
        <ArrowLeft size={19} aria-hidden="true" />
        Back home
      </Link>
      <Link to="/projects">
        <FolderKanban size={19} aria-hidden="true" />
        Browse projects
      </Link>
    </div>
  </div>
);

export default NotFoundComp;
