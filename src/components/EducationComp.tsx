import ReusableTitle from "./sub-components/ReusableTitle";
import "../styles/EducationComp.css";
import { educationData } from "../Data/Data";
import { div as MDiv } from "motion/react-client";
import { defaultSpring, fadeIn } from "../animations/animation";
import { BadgeCheck, GraduationCap } from "lucide-react";

const EducationComp = () => {
  const topGpa = educationData.timelineData.reduce((best, entry) => {
    const value = Number.parseFloat(entry.gpa);
    return Number.isFinite(value) && value > best ? value : best;
  }, 0);

  return (
    <div className="education-page">
      <ReusableTitle title={"Education"} />

      <header className="edu-hero">
        <div className="edu-hero-copy">
          <span className="edu-eyebrow">~/education</span>
          <h2>Four programmes, one direction.</h2>
          <p>
            From a school in Navelim to a postgraduate degree at Goa University.
            The credentials mattered less than the habit they built: learn the
            fundamentals, then make something with them.
          </p>
        </div>

        <dl className="edu-stats" aria-label="Education at a glance">
          <div>
            <dt>Programmes</dt>
            <dd>{educationData.timelineData.length}</dd>
          </div>
          <div>
            <dt>Years</dt>
            <dd>2005—2024</dd>
          </div>
          <div>
            <dt>Top CGPA</dt>
            <dd>{topGpa.toFixed(2)}</dd>
          </div>
          <div>
            <dt>Credentials</dt>
            <dd>{educationData.certificationData.length}</dd>
          </div>
        </dl>
      </header>

      <section className="edu-ledger" aria-labelledby="edu-ledger-title">
        <div className="edu-section-head">
          <GraduationCap size={23} strokeWidth={1.2} aria-hidden="true" />
          <h2 id="edu-ledger-title">Academic ledger</h2>
          <span>Newest first</span>
        </div>

        <ol className="edu-timeline">
          {educationData.timelineData.map((edu, index) => (
            <li className="edu-entry" key={edu.degree}>
              <div className="edu-rail" aria-hidden="true">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <i />
              </div>

              <MDiv
                className="edu-card"
                initial={fadeIn.initialy}
                whileInView={fadeIn.whileInViewy}
                transition={defaultSpring}
              >
                <div className="edu-card-head">
                  <div className="edu-card-title">
                    <span className="edu-level">{edu.level}</span>
                    <h3>{edu.degree}</h3>
                    <p
                      className="edu-institution"
                      data-testid={`${edu.degree}-${edu.institution}`}
                    >
                      {edu.institution}
                    </p>
                  </div>

                  <div className="edu-card-meta">
                    <span className="edu-duration">{edu.duration}</span>
                    <span className="edu-gpa">CGPA {edu.gpa}</span>
                  </div>
                </div>

                <ul className="edu-highlights">
                  {edu.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </MDiv>
            </li>
          ))}
        </ol>

        <p className="edu-now">
          <span>Then</span> a classroom in Navelim.
          <span>Now</span> a frontend role in Bengaluru. Same loop: learn it,
          build it, explain it.
        </p>
      </section>

      <section className="edu-credentials" aria-labelledby="edu-credentials-title">
        <div className="edu-section-head">
          <BadgeCheck size={23} strokeWidth={1.2} aria-hidden="true" />
          <h2 id="edu-credentials-title">Credentials &amp; coursework</h2>
          <span>What filled the gaps</span>
        </div>

        <ul className="edu-credential-grid">
          {educationData.certificationData.map((cert, certIndex) => (
            <li className="edu-credential" key={cert.courseName}>
              <strong>{cert.courseName}</strong>
              <span
                className="edu-credential-author"
                data-testid={`${certIndex}-${cert.authorName}`}
              >
                {cert.authorName}
              </span>
              <span className="edu-credential-tags">
                {cert.tags.map((tag, tagIndex) => (
                  <span
                    key={tag}
                    data-testid={`${tagIndex}-${tag}-${cert.courseName}`}
                  >
                    {tag}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default EducationComp;
