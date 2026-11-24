import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  LinkIcon,
} from "lucide-react";
import { projectData } from "../Data/Data";
import "../styles/ProjectDetail.css";

const ProjectDetailComp = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="project-detail project-detail-missing">
        <span className="project-detail-eyebrow">404</span>
        <h1>Project not found</h1>
        <p>That case study does not exist, or it has moved.</p>
        <Link className="project-back-link" to="/projects">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to projects
        </Link>
      </div>
    );
  }

  const currentIndex = projectData.findIndex((item) => item.slug === project.slug);
  const nextProject = projectData[(currentIndex + 1) % projectData.length];
  const gallery = project.projectImages.slice(1, 4);

  return (
    <article className="project-detail">
      <Link className="project-back-link" to="/projects">
        <ArrowLeft size={16} aria-hidden="true" />
        All projects
      </Link>

      <header className="project-detail-hero">
        <div className="project-detail-heading">
          <span className="project-detail-eyebrow">Case study</span>
          <h1>{project.projectTitle}</h1>
          <p className="project-detail-summary">{project.caseStudy.summary}</p>

          <dl className="project-detail-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
          </dl>

          <div className="project-detail-actions">
            <a
              className="project-detail-action is-primary"
              href={project.projectLinks.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkIcon size={16} aria-hidden="true" />
              View live
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              className="project-detail-action"
              href={project.projectLinks.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} aria-hidden="true" />
              Source
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="project-detail-cover">
          <img
            src={project.projectImages[0]}
            alt={`${project.projectTitle} interface preview`}
          />
        </div>
      </header>

      <div className="project-detail-body">
        <div className="project-detail-main">
          <section
            className="project-detail-section"
            aria-labelledby="project-problem-title"
          >
            <h2 id="project-problem-title">The problem</h2>
            <p>{project.caseStudy.problem}</p>
          </section>

          <section
            className="project-detail-section"
            aria-labelledby="project-approach-title"
          >
            <h2 id="project-approach-title">The approach</h2>
            <ol className="project-detail-steps">
              {project.caseStudy.approach.map((step, index) => (
                <li key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <section
            className="project-detail-section project-detail-learned"
            aria-labelledby="project-learned-title"
          >
            <h2 id="project-learned-title">What I learned</h2>
            <p>{project.caseStudy.learned}</p>
          </section>
        </div>

        <aside className="project-detail-aside" aria-label="Project details">
          <section className="project-detail-panel">
            <h2>Highlights</h2>
            <ul className="project-detail-highlights">
              {project.caseStudy.highlights.map((highlight) => (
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
                {gallery.map((image, index) => (
                  <img
                    key={image}
                    src={image}
                    alt={`${project.projectTitle} detail ${index + 1}`}
                    loading="lazy"
                  />
                ))}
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
            <ArrowRight size={18} aria-hidden="true" />
          </strong>
        </Link>
      </nav>
    </article>
  );
};

export default ProjectDetailComp;
