import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  LinkIcon,
  Maximize2,
} from "lucide-react";
import ProjectLightbox from "./sub-components/ProjectLightbox";
import { projectData } from "../Data/Data";
import "../styles/ProjectDetail.css";

const chapters = [
  { id: "context", label: "Context" },
  { id: "problem", label: "Problem" },
  { id: "approach", label: "Approach" },
  { id: "decisions", label: "Decisions" },
  { id: "architecture", label: "Architecture" },
  { id: "challenges", label: "Challenges" },
  { id: "results", label: "Results" },
  { id: "reflection", label: "Reflection" },
];

const ProjectDetailComp = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const project = projectData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="project-detail project-detail-missing">
        <span className="project-detail-eyebrow">404</span>
        <h1>Project not found</h1>
        <p>That case study does not exist, or it has moved.</p>
        <Link className="project-back-link" to="/projects">
          <ArrowLeft size={19} aria-hidden="true" />
          Back to projects
        </Link>
      </div>
    );
  }

  const currentIndex = projectData.findIndex(
    (item) => item.slug === project.slug
  );
  const nextProject = projectData[(currentIndex + 1) % projectData.length];
  const gallery = project.projectImages.slice(1, 4);
  const isActive = /present|ongoing/i.test(project.timeline);
  const caseStudy = project.caseStudy;

  return (
    <article className="project-detail">
      <Link className="project-back-link" to="/projects">
        <ArrowLeft size={19} aria-hidden="true" />
        All projects
      </Link>

      <header className="project-detail-hero">
        <div className="project-detail-heading">
          <span className="project-detail-eyebrow">
            Case study · {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(projectData.length).padStart(2, "0")}
          </span>
          <h1>{project.projectTitle}</h1>
          <p className="project-detail-summary">{caseStudy.summary}</p>

          <dl className="project-detail-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className={isActive ? "is-active" : undefined}>
                {isActive ? "Active build" : "Shipped"}
              </dd>
            </div>
          </dl>

          <div className="project-detail-actions">
            <a
              className="project-detail-action is-primary"
              href={project.projectLinks.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkIcon size={19} aria-hidden="true" />
              View live
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              className="project-detail-action"
              href={project.projectLinks.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={19} aria-hidden="true" />
              Source
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="project-detail-cover">
          <button
            type="button"
            className="project-detail-cover-button"
            onClick={() => setLightboxIndex(0)}
            aria-label={`Open ${project.projectTitle} image gallery`}
          >
            <img
              src={project.projectImages[0]}
              alt={`${project.projectTitle} interface preview`}
            />
            <span className="project-detail-zoom" aria-hidden="true">
              <Maximize2 size={15} />
            </span>
          </button>
          <figcaption>{project.projectDescription}</figcaption>
        </figure>
      </header>

      <section className="project-metrics" aria-label="Outcomes at a glance">
        {caseStudy.metrics.map((metric) => (
          <div className="project-metric" key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </section>

      <div className="project-detail-body">
        <nav className="project-chapters" aria-label="Case study chapters">
          <span className="project-chapters-label">On this page</span>
          <ol>
            {chapters.map((chapter, index) => (
              <li key={chapter.id}>
                <a href={`#${chapter.id}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {chapter.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="project-detail-main">
          <section
            className="project-section"
            id="context"
            aria-labelledby="project-context-title"
          >
            <span className="project-section-index">01</span>
            <div>
              <h2 id="project-context-title">Context</h2>
              <p>{caseStudy.context}</p>
            </div>
          </section>

          <section
            className="project-section"
            id="problem"
            aria-labelledby="project-problem-title"
          >
            <span className="project-section-index">02</span>
            <div>
              <h2 id="project-problem-title">The problem</h2>
              <p>{caseStudy.problem}</p>

              <h3 className="project-subhead">Constraints</h3>
              <ul className="project-constraints">
                {caseStudy.constraints.map((constraint) => (
                  <li key={constraint}>{constraint}</li>
                ))}
              </ul>
            </div>
          </section>

          <section
            className="project-section"
            id="approach"
            aria-labelledby="project-approach-title"
          >
            <span className="project-section-index">03</span>
            <div>
              <h2 id="project-approach-title">Approach</h2>
              <ol className="project-phases">
                {caseStudy.approach.map((phase, index) => (
                  <li key={phase.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{phase.title}</h3>
                      <p>{phase.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            className="project-section"
            id="decisions"
            aria-labelledby="project-decisions-title"
          >
            <span className="project-section-index">04</span>
            <div>
              <h2 id="project-decisions-title">Key decisions</h2>
              <div className="project-table-wrap">
                <table>
                  <caption>Decisions and their trade-offs</caption>
                  <thead>
                    <tr>
                      <th scope="col">Decision</th>
                      <th scope="col">Choice</th>
                      <th scope="col">Trade-off</th>
                    </tr>
                  </thead>
                  <tbody>
                    {caseStudy.decisions.map((entry) => (
                      <tr key={entry.decision}>
                        <th scope="row">{entry.decision}</th>
                        <td>{entry.choice}</td>
                        <td>{entry.tradeoff}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section
            className="project-section"
            id="architecture"
            aria-labelledby="project-architecture-title"
          >
            <span className="project-section-index">05</span>
            <div>
              <h2 id="project-architecture-title">Architecture</h2>
              <div className="project-architecture">
                {caseStudy.architecture.map((group) => (
                  <section className="project-arch-group" key={group.label}>
                    <h3>{group.label}</h3>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </section>

          <section
            className="project-section"
            id="challenges"
            aria-labelledby="project-challenges-title"
          >
            <span className="project-section-index">06</span>
            <div>
              <h2 id="project-challenges-title">Challenges &amp; fixes</h2>
              <ol className="project-challenges">
                {caseStudy.challenges.map((entry) => (
                  <li key={entry.challenge}>
                    <div>
                      <span>Challenge</span>
                      <h3>{entry.challenge}</h3>
                    </div>
                    <div>
                      <span>Fix</span>
                      <p>{entry.fix}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            className="project-section"
            id="results"
            aria-labelledby="project-results-title"
          >
            <span className="project-section-index">07</span>
            <div>
              <h2 id="project-results-title">Results</h2>
              <ul className="project-results">
                {caseStudy.results.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>
            </div>
          </section>

          <section
            className="project-section project-reflection"
            id="reflection"
            aria-labelledby="project-reflection-title"
          >
            <span className="project-section-index">08</span>
            <div>
              <h2 id="project-reflection-title">Reflection</h2>
              <p>{caseStudy.learned}</p>

              <h3 className="project-subhead">If I rebuilt it</h3>
              <ul className="project-improvements">
                {caseStudy.improvements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <aside className="project-detail-aside" aria-label="Project details">
          <section className="project-detail-panel">
            <h2>Highlights</h2>
            <ul className="project-detail-highlights">
              {caseStudy.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </section>

          <section className="project-detail-panel">
            <h2>Stack</h2>
            <ul className="project-detail-stack">
              {project.techStackIcons.map((tech) => (
                <li key={tech.name}>
                  <img src={tech.icon} alt="" aria-hidden="true" />
                  {tech.name}
                </li>
              ))}
            </ul>
          </section>

          {gallery.length > 0 && (
            <section className="project-detail-panel">
              <h2>More views</h2>
              <div className="project-detail-gallery">
                {gallery.map((image, index) => {
                  const imageIndex = index + 1;

                  return (
                    <button
                      key={image}
                      type="button"
                      className="project-gallery-item"
                      onClick={() => setLightboxIndex(imageIndex)}
                      aria-label={`Open ${project.projectTitle} image ${
                        imageIndex + 1
                      } of ${project.projectImages.length}`}
                    >
                      <img
                        src={image}
                        alt={`${project.projectTitle} detail ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                      />
                      <span
                        className="project-gallery-zoom"
                        aria-hidden="true"
                      >
                        <Maximize2 size={14} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </aside>
      </div>

      <nav className="project-detail-next" aria-label="Project navigation">
        <Link to={`/projects/${nextProject.slug}`}>
          <span>Next case study</span>
          <strong>
            {nextProject.projectTitle}
            <ArrowRight size={21} aria-hidden="true" />
          </strong>
        </Link>
      </nav>

      {lightboxIndex !== null && (
        <ProjectLightbox
          images={project.projectImages}
          title={project.projectTitle}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </article>
  );
};

export default ProjectDetailComp;
