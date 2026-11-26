import ReusableTitle from "./sub-components/ReusableTitle";
import "../styles/EducationComp.css";
import { educationData } from "../Data/Data";
import { div as MDiv } from "motion/react-client";
import { defaultSpring, fadeIn } from "../animations/animation";
import { BadgeCheck, GraduationCap } from "lucide-react";
import MatrixHover from "./sub-components/MatrixHover";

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
                className="edu-card matrix-surface"
                initial={fadeIn.initialy}
                whileInView={fadeIn.whileInViewy}
                transition={defaultSpring}
              >
                <MatrixHover intensity="medium" />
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
          <span>Self-directed, applied</span>
        </div>

        <ol className="edu-cert-list">
          {educationData.certificationData.map((cert, certIndex) => (
            <li
              className="edu-cert matrix-surface"
              key={cert.courseName}
            >
              <MatrixHover intensity="medium" />

              <span className="edu-cert-index" aria-hidden="true">
                {String(certIndex + 1).padStart(2, "0")}
              </span>

              <div className="edu-cert-body">
                <div className="edu-cert-head">
                  <h3>{cert.courseName}</h3>
                  <span
                    className="edu-cert-author"
                    data-testid={`${certIndex}-${cert.authorName}`}
                  >
                    {cert.authorName}
                  </span>
                </div>

                <p className="edu-cert-description">{cert.description}</p>

                <ul
                  className="edu-cert-tags"
                  aria-label={`Skills covered in ${cert.courseName}`}
                >
                  {cert.tags.map((tag, tagIndex) => (
                    <li
                      key={tag}
                      data-testid={`${tagIndex}-${tag}-${cert.courseName}`}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <span className="edu-cert-mark" aria-hidden="true">
                <BadgeCheck size={20} strokeWidth={1.3} />
              </span>
            </li>
          ))}
        </ol>

        <p className="edu-cert-note">
          <span>Note</span> Self-directed coursework — applied in the
          projects above.
        </p>
      </section>
    </div>
  );
};

export default EducationComp;
