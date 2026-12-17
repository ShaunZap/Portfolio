import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ProjectDetailComp from "../components/ProjectDetailComp";
import { projectData } from "../Data/Data";

const renderProject = (slug: string) =>
  render(
    <MemoryRouter initialEntries={[`/projects/${slug}`]}>
      <Routes>
        <Route path="/projects/:slug" element={<ProjectDetailComp />} />
      </Routes>
    </MemoryRouter>
  );

describe("ProjectDetailComp", () => {
  it("renders the hero, context, and problem for a project", () => {
    const project = projectData.find((item) => item.slug === "blueprint")!;
    renderProject(project.slug);

    expect(
      screen.getByRole("heading", { level: 1, name: project.projectTitle })
    ).toBeInTheDocument();
    expect(screen.getByText(project.caseStudy.summary)).toBeInTheDocument();
    expect(screen.getByText(project.caseStudy.context)).toBeInTheDocument();
    expect(screen.getByText(project.caseStudy.problem)).toBeInTheDocument();
    expect(screen.getByText(project.role)).toBeInTheDocument();
    expect(screen.getByText(project.timeline)).toBeInTheDocument();
    expect(screen.getByText(project.projectDescription)).toBeInTheDocument();

    const live = screen.getByRole("link", { name: /view live/i });
    const source = screen.getByRole("link", { name: /source/i });

    expect(live).toHaveAttribute("href", project.projectLinks.live);
    expect(source).toHaveAttribute("href", project.projectLinks.github);

    expect(
      screen.getByRole("link", { name: "All projects" })
    ).toHaveAttribute("href", "/projects");
  });

  it("renders the outcome metrics, constraints, and phased approach", () => {
    const project = projectData[0];
    renderProject(project.slug);

    const metrics = screen.getByRole("region", {
      name: "Outcomes at a glance",
    });
    project.caseStudy.metrics.forEach((metric) => {
      expect(within(metrics).getByText(metric.value)).toBeInTheDocument();
      expect(within(metrics).getByText(metric.label)).toBeInTheDocument();
    });

    project.caseStudy.constraints.forEach((constraint) => {
      expect(screen.getByText(constraint)).toBeInTheDocument();
    });

    project.caseStudy.approach.forEach((phase) => {
      expect(
        screen.getByRole("heading", { name: phase.title })
      ).toBeInTheDocument();
      expect(screen.getByText(phase.detail)).toBeInTheDocument();
    });
  });

  it("renders decisions, architecture, challenges, and results", () => {
    const project = projectData[0];
    renderProject(project.slug);

    const decisions = screen.getByRole("table", {
      name: "Decisions and their trade-offs",
    });
    project.caseStudy.decisions.forEach((entry) => {
      const row = within(decisions).getByRole("row", {
        name: new RegExp(entry.decision, "i"),
      });
      expect(within(row).getByText(entry.decision)).toBeInTheDocument();
      expect(within(row).getByText(entry.choice)).toBeInTheDocument();
      expect(within(row).getByText(entry.tradeoff)).toBeInTheDocument();
    });

    project.caseStudy.architecture.forEach((group) => {
      const groupHeading = screen.getByRole("heading", { name: group.label });
      const groupCard = groupHeading.closest(".project-arch-group");
      expect(groupCard).not.toBeNull();

      group.items.forEach((item) => {
        expect(within(groupCard as HTMLElement).getByText(item)).toBeInTheDocument();
      });
    });

    project.caseStudy.challenges.forEach((entry) => {
      expect(
        screen.getByRole("heading", { name: entry.challenge })
      ).toBeInTheDocument();
      expect(screen.getByText(entry.fix)).toBeInTheDocument();
    });

    project.caseStudy.results.forEach((result) => {
      expect(screen.getByText(result)).toBeInTheDocument();
    });
  });

  it("renders the reflection, improvements, highlights, and gallery", () => {
    const project = projectData[0];
    renderProject(project.slug);

    expect(screen.getByText(project.caseStudy.learned)).toBeInTheDocument();

    project.caseStudy.improvements.forEach((improvement) => {
      expect(screen.getByText(improvement)).toBeInTheDocument();
    });

    project.caseStudy.highlights.forEach((highlight) => {
      expect(screen.getByText(highlight)).toBeInTheDocument();
    });

    const stackHeading = screen.getByRole("heading", { name: "Stack" });
    const stackPanel = stackHeading.closest(".project-detail-panel");
    expect(stackPanel).not.toBeNull();

    project.techStackIcons.forEach((tech) => {
      expect(
        within(stackPanel as HTMLElement).getByText(tech.name)
      ).toBeInTheDocument();
    });

    const galleryImages = screen.getAllByRole("img", {
      name: /detail \d/i,
    });
    expect(galleryImages).toHaveLength(
      Math.min(3, Math.max(0, project.projectImages.length - 1))
    );
  });

  it("exposes the chapters and the next case study", () => {
    const project = projectData[0];
    const nextProject = projectData[1];
    renderProject(project.slug);

    const chapters = screen.getByRole("navigation", {
      name: "Case study chapters",
    });
    expect(
      within(chapters).getByRole("link", { name: /Context/i })
    ).toHaveAttribute("href", "#context");
    expect(
      within(chapters).getByRole("link", { name: /Reflection/i })
    ).toHaveAttribute("href", "#reflection");

    const next = screen.getByRole("navigation", { name: "Project navigation" });
    expect(
      within(next).getByRole("link", {
        name: new RegExp(nextProject.projectTitle, "i"),
      })
    ).toHaveAttribute("href", `/projects/${nextProject.slug}`);
  });

  it("opens the case study gallery and steps through every image", () => {
    const project = projectData[0];
    const total = project.projectImages.length;
    renderProject(project.slug);

    fireEvent.click(
      screen.getByRole("button", {
        name: new RegExp(`Open ${project.projectTitle} image 2 of ${total}`, "i"),
      })
    );

    const dialog = screen.getByRole("dialog", {
      name: `${project.projectTitle} image gallery`,
    });

    expect(
      within(dialog).getByRole("img", {
        name: `${project.projectTitle} case study image 2 of ${total}`,
      })
    ).toBeInTheDocument();
    expect(within(dialog).getByText(`02 / 0${total}`)).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Next image" }));
    expect(
      within(dialog).getByRole("img", {
        name: `${project.projectTitle} case study image 3 of ${total}`,
      })
    ).toBeInTheDocument();

    fireEvent.click(
      within(dialog).getByRole("button", { name: "Previous image" })
    );
    expect(
      within(dialog).getByRole("img", {
        name: `${project.projectTitle} case study image 2 of ${total}`,
      })
    ).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "ArrowRight" });
    fireEvent.keyDown(document, { key: "Escape" });

    expect(
      screen.queryByRole("dialog", { name: `${project.projectTitle} image gallery` })
    ).not.toBeInTheDocument();
  });

  it("opens the gallery from the cover image and wraps to the last image", () => {
    const project = projectData[0];
    const total = project.projectImages.length;
    renderProject(project.slug);

    fireEvent.click(
      screen.getByRole("button", {
        name: `Open ${project.projectTitle} image gallery`,
      })
    );

    const dialog = screen.getByRole("dialog", {
      name: `${project.projectTitle} image gallery`,
    });

    expect(
      within(dialog).getByRole("img", {
        name: `${project.projectTitle} case study image 1 of ${total}`,
      })
    ).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "ArrowLeft" });
    expect(
      within(dialog).getByRole("img", {
        name: `${project.projectTitle} case study image ${total} of ${total}`,
      })
    ).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Close gallery" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders a useful not-found state", () => {
    renderProject("does-not-exist");

    expect(
      screen.getByRole("heading", { level: 1, name: "Project not found" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /back to projects/i })
    ).toHaveAttribute("href", "/projects");
  });
});
