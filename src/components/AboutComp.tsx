import { useEffect, useMemo, useState } from "react";
import { div as MDiv } from "motion/react-client";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Clock3,
  FileUser,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Wrench,
} from "lucide-react";
import ReusableTitle from "./sub-components/ReusableTitle";
import MatrixHover from "./sub-components/MatrixHover";
import PixelPortrait from "./sub-components/PixelPortrait";
import { AboutData, experienceData, skillsData } from "../Data/Data";
import { defaultSpring, fadeIn } from "../animations/animation";
import "../styles/AboutComp.css";

const coreSkillNames = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
];

const allSkills = [
  ...skillsData.frontendData,
  ...skillsData.backEndData,
  ...skillsData.databaseData,
  ...skillsData.otherToolsData,
];

const hobbyKeys = Object.keys(AboutData.hobbies) as Array<
  keyof typeof AboutData.hobbies
>;

function formatGoaTime() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

const AboutComp = () => {
  const [activeHobby, setActiveHobby] = useState<(typeof hobbyKeys)[number]>(
    hobbyKeys[0]
  );
  const [localTime, setLocalTime] = useState(formatGoaTime);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(formatGoaTime());
    }, 60_000);

    return () => window.clearInterval(timer);
  }, []);

  const toolbox = useMemo(
    () =>
      coreSkillNames
        .map((name) => allSkills.find((skill) => skill.title === name))
        .filter((skill): skill is NonNullable<typeof skill> => Boolean(skill)),
    []
  );

  const paragraphs = AboutData.description.split("\n\n");
  const activeCategory = AboutData.hobbies[activeHobby];

  return (
    <div>
      <ReusableTitle title={"About"} />

      <div className="about-bento">
        <MDiv
          className="about-card about-portrait-card matrix-surface"
          initial={fadeIn.initialy}
          whileInView={fadeIn.whileInViewy}
          transition={defaultSpring}
        >
          <div className="about-portrait-frame">
            <PixelPortrait src={AboutData.profilePic} alt="shaun-image" />
          </div>
          <div className="about-status">
            <span className="about-status-dot" aria-hidden="true" />
            {AboutData.availability}
          </div>
          <div className="about-location">
            <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
            {AboutData.location}
          </div>
          <div className="about-time">
            <Clock3 size={18} strokeWidth={1.5} aria-hidden="true" />
            {localTime} IST
          </div>
        </MDiv>

        <MDiv
          className="about-card about-intro-card matrix-surface"
          initial={fadeIn.initialy}
          whileInView={fadeIn.whileInViewy}
          transition={defaultSpring}
        >
          <MatrixHover intensity="medium" />
          <span className="about-eyebrow">~/about</span>
          <div className="about-description" data-testid="about-desc">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </MDiv>

        <MDiv
          className="about-card about-experience-card matrix-surface"
          initial={fadeIn.initialy}
          whileInView={fadeIn.whileInViewy}
          transition={defaultSpring}
        >
          <MatrixHover intensity="medium" />
          <div className="about-card-head">
            <span className="about-eyebrow">Experience</span>
            <Link className="about-journey-link" to="/experience">
              Full experience
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <ol className="about-journey-list">
            {experienceData.map((role) => (
              <li className="about-journey-item" key={role.companyName}>
                <div className="about-journey-top">
                  <span className="about-journey-role">{role.jobTitle}</span>
                  <span className="about-journey-duration">
                    {role.jobDuration}
                  </span>
                </div>
                <span className="about-journey-company">
                  {role.companyName}
                </span>
                <p className="about-journey-desc">{role.jobDescription}</p>
              </li>
            ))}
          </ol>
        </MDiv>

        <MDiv
          className="about-card about-current-card matrix-surface"
          initial={fadeIn.initialy}
          whileInView={fadeIn.whileInViewy}
          transition={defaultSpring}
        >
          <MatrixHover intensity="medium" />
          <span className="about-eyebrow">Currently</span>
          <div className="about-current">
            <Sparkles size={19} strokeWidth={1.5} aria-hidden="true" />
            <p>{AboutData.currently}</p>
          </div>
          <Link className="about-card-link" to="/projects">
            See what I&apos;ve built
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </MDiv>

        <MDiv
          className="about-card about-focus-card matrix-surface"
          initial={fadeIn.initialy}
          whileInView={fadeIn.whileInViewy}
          transition={defaultSpring}
        >
          <MatrixHover intensity="medium" />
          <span className="about-eyebrow">Focus</span>
          <div className="about-focus-list">
            {AboutData.focus.map((item) => (
              <span className="about-focus-chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </MDiv>

        <MDiv
          className="about-card about-toolbox-card matrix-surface"
          initial={fadeIn.initialy}
          whileInView={fadeIn.whileInViewy}
          transition={defaultSpring}
        >
          <MatrixHover intensity="medium" />
          <div className="about-card-head">
            <span className="about-eyebrow">Core stack</span>
            <Wrench size={18} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div className="about-toolbox">
            {toolbox.map((skill) => (
              <Link
                className="about-tool"
                to="/skills"
                key={skill.title}
                aria-label={`${skill.title} skills`}
              >
                <img src={skill.icon} alt="" aria-hidden="true" />
                <span>{skill.title}</span>
              </Link>
            ))}
          </div>
          <Link className="about-card-link about-toolbox-link" to="/skills">
            View all skills
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </MDiv>

        <MDiv
          className="about-card about-hobbies-card matrix-surface"
          initial={fadeIn.initialy}
          whileInView={fadeIn.whileInViewy}
          transition={defaultSpring}
        >
          <MatrixHover intensity="medium" />
          <div className="about-hobbies-head">
            <div>
              <span className="about-eyebrow">{AboutData.subtitle}</span>
              <h2>Off the Clock</h2>
            </div>
            <div
              className="about-hobby-tabs"
              role="tablist"
              aria-label="Hobbies"
              onKeyDown={(event) => {
                if (
                  event.key !== "ArrowLeft" &&
                  event.key !== "ArrowRight" &&
                  event.key !== "Home" &&
                  event.key !== "End"
                ) {
                  return;
                }

                event.preventDefault();

                const currentIndex = hobbyKeys.indexOf(activeHobby);
                const nextIndex =
                  event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? hobbyKeys.length - 1
                      : (currentIndex +
                          (event.key === "ArrowRight" ? 1 : -1) +
                          hobbyKeys.length) %
                        hobbyKeys.length;

                const nextHobby = hobbyKeys[nextIndex];
                setActiveHobby(nextHobby);
                document.getElementById(`hobby-tab-${nextHobby}`)?.focus();
              }}
            >
              {hobbyKeys.map((key) => (
                <button
                  key={key}
                  type="button"
                  id={`hobby-tab-${key}`}
                  role="tab"
                  aria-selected={activeHobby === key}
                  aria-controls={`hobby-panel-${key}`}
                  className={`about-hobby-tab ${
                    activeHobby === key ? "is-active" : ""
                  }`}
                  onClick={() => setActiveHobby(key)}
                >
                  {AboutData.hobbies[key].title}
                </button>
              ))}
            </div>
          </div>

          <p className="about-hobbies-description" data-testid="hobbie-desc">
            {AboutData.description2}
          </p>

          <div
            className="about-hobby-panel"
            id={`hobby-panel-${activeHobby}`}
            role="tabpanel"
            aria-labelledby={`hobby-tab-${activeHobby}`}
          >
            <ol>
              {activeCategory.items.map((item, index) => (
                <li
                  key={item}
                  data-testid={`hobby-${item}-${index}-${activeCategory.title}`}
                >
                  <span className="about-hobby-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </MDiv>

        <MDiv
          className="about-card about-connect-card matrix-surface"
          initial={fadeIn.initialy}
          whileInView={fadeIn.whileInViewy}
          transition={defaultSpring}
        >
          <MatrixHover intensity="medium" />
          <span className="about-eyebrow">Find me</span>
          <h2 className="about-connect-title">Let&apos;s build something.</h2>
          <div className="about-connect-links">
            <a
              href="https://www.linkedin.com/in/shaun-barreto/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={19} strokeWidth={1.5} aria-hidden="true" />
              LinkedIn
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/shaun-j-barreto"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={19} strokeWidth={1.5} aria-hidden="true" />
              GitHub
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              href="/shaun_j_barreto_CV_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileUser size={19} strokeWidth={1.5} aria-hidden="true" />
              Résumé
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </MDiv>
      </div>
    </div>
  );
};

export default AboutComp;
