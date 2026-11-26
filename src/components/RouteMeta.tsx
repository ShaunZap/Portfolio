import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { projectData } from "../Data/Data";

const SITE_URL = "https://portfolio-seven-omega-20.vercel.app";
const DEFAULT_TITLE = "Shaun J Barreto — Full-Stack Developer";
const DEFAULT_DESCRIPTION =
  "Full-stack developer in Goa building typed, accessible interfaces and dependable APIs with React, TypeScript, Node.js, and PostgreSQL.";

type RouteMeta = {
  title: string;
  description: string;
};

const routeMeta: Record<string, RouteMeta> = {
  "/": {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  "/about": {
    title: "About — Shaun J Barreto",
    description:
      "Full-stack developer, AI explorer, and problem solver based in Goa, India. See what I'm building, what I focus on, and what I do off the clock.",
  },
  "/projects": {
    title: "Projects & Case Studies — Shaun J Barreto",
    description:
      "Case studies for full-stack products built with React, Next.js, TypeScript, Node.js, PostgreSQL, and AWS.",
  },
  "/experience": {
    title: "Experience — Shaun J Barreto",
    description:
      "Frontend and full-stack engineering experience across product teams, from responsive interfaces to API integration.",
  },
  "/education": {
    title: "Education & Certifications — Shaun J Barreto",
    description:
      "Computer applications degrees, academic highlights, and the courses behind my full-stack foundation.",
  },
  "/skills": {
    title: "Skills & Evidence — Shaun J Barreto",
    description:
      "The tools I reach for, the projects I've used them in, and what I'm learning next. No percentages, just evidence.",
  },
};

const notFoundMeta: RouteMeta = {
  title: "Page not found — Shaun J Barreto",
  description:
    "This page doesn't exist. Head back to the portfolio home or browse the project case studies.",
};

function getMeta(pathname: string): RouteMeta {
  if (pathname.startsWith("/projects/")) {
    const slug = pathname.replace(/^\/projects\//, "").replace(/\/$/, "");
    const project = projectData.find((item) => item.slug === slug);

    if (project) {
      return {
        title: `${project.projectTitle} Case Study — Shaun J Barreto`,
        description: project.caseStudy.summary,
      };
    }

    if (!slug) return routeMeta["/projects"];
  }

  return routeMeta[pathname] ?? notFoundMeta;
}

function upsertMeta(attribute: "name" | "property", key: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", value);
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getMeta(pathname);
    const url = `${SITE_URL}${pathname === "/" ? "" : pathname}`;

    document.title = meta.title;
    upsertMeta("name", "description", meta.description);
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", url);
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertCanonical(url);
  }, [pathname]);

  return null;
};

export default RouteMeta;
