import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import MatrixHover from "./sub-components/MatrixHover";
import { sectionLinks } from "../Data/Data";
import "../styles/Sections.css";

const sectionMotion: Record<string, string> = {
  About: "float",
  Projects: "slide",
  Experience: "bob",
  Education: "tilt",
  Skills: "spin",
};

const Sections = () => {
  return (
    <nav className="section-layout" aria-label="Section launcher">
      {sectionLinks.map((data, index) => {
        const Icon = data.icon;
        const motion = sectionMotion[data.name] ?? "float";

        return (
          <Link
            key={data.link}
            to={data.link}
            className="section-card section-card-evervault matrix-surface"
            aria-label={data.name}
          >
            <MatrixHover intensity="evervault" />
            <span className="section-card-top" aria-hidden="true">
              <span className="section-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <ArrowUpRight
                className="section-arrow"
                size={16}
                strokeWidth={1.5}
              />
            </span>

            <span
              className={`section-icon-well is-${motion}`}
              aria-hidden="true"
            >
              <Icon className="section-icon" size={30} strokeWidth={1} />
            </span>

            <span className="section-name">{data.name}</span>
            <span className="section-sweep" aria-hidden="true" />
          </Link>
        );
      })}
    </nav>
  );
};

export default Sections;
