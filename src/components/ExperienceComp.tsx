import { Link } from "react-router-dom";
import ReusableTitle from "./sub-components/ReusableTitle";
import "../styles/ExperienceComp.css";
import { experienceData } from "../Data/Data";
import { div as MDiv } from "motion/react-client";
import { fadeIn, defaultSpring } from "../animations/animation";
import MatrixHover from "./sub-components/MatrixHover";

const ExperienceComp = () => {
  return (
    <div className="experience-page">
      <ReusableTitle title={"Experience"} />

      <header className="exp-hero">
        <div className="exp-hero-copy">
          <span className="exp-eyebrow">~/experience</span>
          <h2>Work, in shipped increments.</h2>
          <p>
            Two roles so far, both about turning requirements into interfaces
            people can actually use. No filler entries — only the work that
            happened.
          </p>
        </div>

        <div className="exp-availability">
          <span className="exp-availability-dot" aria-hidden="true" />
          <div>
            <strong>Open to work</strong>
            <span>Also available for freelance</span>
          </div>
        </div>
      </header>

      <ol className="exp-role-list">
        {experienceData.map((exp, index) => (
          <li
            className={`exp-role${exp.current ? " is-current" : ""}`}
            key={`${exp.companyName}-${exp.jobTitle}`}
          >
            <div className="exp-period">
              <span className="exp-period-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong>{exp.jobDuration}</strong>
              <span className="exp-period-type">{exp.jobType}</span>
              {exp.current && (
                <span className="exp-current">
                  <i aria-hidden="true" />
                  Current
                </span>
              )}
            </div>

            <MDiv
              className="exp-sheet matrix-surface"
              initial={fadeIn.initialy}
              whileInView={fadeIn.whileInViewy}
              transition={defaultSpring}
            >
              <MatrixHover intensity="medium" />
              <header className="exp-head">
                <div>
                  <span className="exp-company">{exp.companyName}</span>
                  <h3>{exp.jobTitle}</h3>
                </div>
                <span className="exp-location">{exp.jobLocation}</span>
              </header>

              <p className="exp-mandate">{exp.jobDescription}</p>

              <div className="exp-columns">
                <section
                  className="exp-column"
                  aria-label={`${exp.jobTitle} responsibilities`}
                >
                  <h4>Owned</h4>
                  <ul>
                    {exp.owned.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section
                  className="exp-column exp-column-shipped"
                  aria-label={`${exp.jobTitle} outcomes`}
                >
                  <h4>Shipped</h4>
                  <ul>
                    {exp.shipped.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="exp-stack">
                <span className="exp-stack-label">Stack</span>
                <ul>
                  {exp.techStack.map((tech) => (
                    <li key={tech} data-testid={`${index}+${tech}`}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </MDiv>
          </li>
        ))}
      </ol>

      <p className="exp-note">
        <span>Now</span> Between roles since March 2026 — interviewing for
        frontend positions while shipping side projects. The case studies are
        the better signal: <Link to="/projects">start there</Link>.
      </p>
    </div>
  );
};

export default ExperienceComp;
