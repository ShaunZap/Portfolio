import { useState } from "react";
import { Link } from "react-router-dom";
import { div as MDiv } from "motion/react-client";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Github,
  LinkIcon,
} from "lucide-react";
import ReusableTitle from "./sub-components/ReusableTitle";
import MatrixHover from "./sub-components/MatrixHover";
import { projectData } from "../Data/Data";
import { defaultSpring, fadeIn } from "../animations/animation";
import type { ProjectData } from "../types/type";
import "../styles/Projects.css";

const PAD = (value: number) => String(value).padStart(2, "0");

const isActiveProject = (project: ProjectData) =>
  /present|ongoing/i.test(project.timeline);

const ProjectPreview = ({ project }: { project: ProjectData }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = project.projectImages;
  const total = images.length;

  if (total === 0) return null;

  const go = (direction: 1 | -1) => {
    setCurrentIndex((current) => (current + direction + total) % total);
  };

  return (
    <figure className="project-media">
      <div className="project-media-frame">
        <img
          src={images[currentIndex]}
          alt={`${project.projectTitle} interface preview ${
            currentIndex + 1
          }`}
          loading="lazy"
          draggable={false}
        />
        <span className="project-media-corner is-top" aria-hidden="true" />
        <span
          className="project-media-corner is-bottom"
          aria-hidden="true"
        />
      </div>

      <div className="project-media-bar">
        <span className="project-media-count">
          {PAD(currentIndex + 1)} / {PAD(total)}
        </span>

        <div className="project-media-controls">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            disabled={total < 2}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            disabled={total < 2}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <figcaption>{project.projectTitle} · interface preview</figcaption>
    </figure>
  );
};

const ProjectEntry = ({
  project,
  index,
}: {
  project: ProjectData;
  index: number;
}) => {
  const active = isActiveProject(project);
  const id = `project-${project.slug}-title`;

  return (
    <MDiv
      className="project-entry matrix-surface"
      role="article"
      aria-labelledby={id}
      initial={fadeIn.initialy}
      whileInView={fadeIn.whileInViewy}
      transition={defaultSpring}
    >
      <MatrixHover intensity="strong" />

      <div className="project-entry-rail" aria-hidden="true">
        <span className="project-entry-index">{PAD(index + 1)}</span>
        <span
          className={`project-entry-spine${active ? " is-active" : ""}`}
        />
      </div>

      <div className="project-entry-body">
        <header className="project-entry-head">
          <div className="project-entry-heading">
            <span className="project-entry-kicker">
              Case study // {PAD(index + 1)} of {PAD(projectData.length)}
            </span>
            <h2 id={id}>{project.projectTitle}</h2>
          </div>

          <span
            className={`project-entry-status${active ? " is-active" : ""}`}
          >
            <i aria-hidden="true" />
            {active ? "Active build" : "Shipped"}
          </span>
        </header>

        <p className="project-entry-summary">
          {project.projectDescription}
        </p>

        <dl className="project-entry-meta">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>{project.timeline}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.techStackIcons.length} tools</dd>
          </div>
        </dl>

        <div
          className="project-entry-metrics"
          role="group"
          aria-label={`${project.projectTitle} outcomes`}
        >
          {project.caseStudy.metrics.map((metric) => (
            <div className="project-entry-metric" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>

        <div
          className="project-entry-stack"
          role="group"
          aria-label={`${project.projectTitle} technology stack`}
        >
          {project.techStackIcons.map((tech) => (
            <span className="project-stack-chip" key={tech.name}>
              <img src={tech.icon} alt={tech.name} />
              {tech.name}
            </span>
          ))}
        </div>

        <div className="project-entry-actions">
          <Link
            className="project-action is-primary"
            to={`/projects/${project.slug}`}
            aria-label={`Read the ${project.projectTitle} case study`}
          >
            <FileText size={18} aria-hidden="true" />
            Case study
            <ArrowRight size={17} aria-hidden="true" />
          </Link>

          <a
            className="project-action"
            href={project.projectLinks.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.projectTitle} live link`}
          >
            <LinkIcon size={18} aria-hidden="true" />
            Live
          </a>

          <a
            className="project-action"
            href={project.projectLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.projectTitle} github`}
          >
            <Github size={18} aria-hidden="true" />
            Source
          </a>
        </div>
      </div>

      <ProjectPreview project={project} />
    </MDiv>
  );
};

const ProjectsComp = () => {
  const activeCount = projectData.filter(isActiveProject).length;
  const liveCount = projectData.filter(
    (project) => project.projectLinks.live
  ).length;

  return (
    <div className="projects-page">
      <ReusableTitle title="Projects" />

      <header className="projects-hero">
        <div className="projects-hero-copy">
          <span className="projects-eyebrow">~/projects</span>
          <h2>Five builds, one throughline.</h2>
          <p>
            Full-stack products built to stay fast under real workflow data.
            Each case study covers the constraints, the decisions, and what
            shipped — not just the screenshots.
          </p>
        </div>

        <dl className="projects-stats" aria-label="Projects at a glance">
          <div>
            <dt>Projects</dt>
            <dd>{PAD(projectData.length)}</dd>
          </div>
          <div>
            <dt>Active</dt>
            <dd>{PAD(activeCount)}</dd>
          </div>
          <div>
            <dt>Live</dt>
            <dd>{PAD(liveCount)}</dd>
          </div>
          <div>
            <dt>Case studies</dt>
            <dd>{PAD(projectData.length)}</dd>
          </div>
        </dl>
      </header>

      <div className="project-index">
        {projectData.map((project, index) => (
          <ProjectEntry
            key={project.slug}
            project={project}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectsComp;
