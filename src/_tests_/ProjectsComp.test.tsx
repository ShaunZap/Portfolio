import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vitest } from "vitest";
import ProjectsComp from "../components/ProjectsComp";
import { projectData } from "../Data/Data";

const renderProjects = () =>
  render(
    <MemoryRouter>
      <ProjectsComp />
    </MemoryRouter>
  );

describe("ProjectsComp", () => {
  it("renders the ReusableTitle", () => {
    renderProjects();
    expect(screen.getByTestId("reusable-title")).toHaveTextContent("Projects");
  });

  it("renders all projects with title, description, stack, and links", () => {
    renderProjects();

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach((card, index) => {
      const project = projectData[index];
      const utils = within(card as HTMLElement);

      expect(utils.getByText(project.projectTitle)).toBeInTheDocument();
      expect(utils.getByText(project.projectDescription)).toBeInTheDocument();

      project.techStackIcons.forEach((tech) => {
        expect(utils.getByAltText(tech.name)).toBeInTheDocument();
      });

      expect(utils.getByRole("link", { name: /github/i })).toHaveAttribute(
        "href",
        project.projectLinks.github
      );
      expect(utils.getByRole("link", { name: /live link/i })).toHaveAttribute(
        "href",
        project.projectLinks.live
      );
      expect(
        utils.getByRole("link", {
          name: `Read the ${project.projectTitle} case study`,
        })
      ).toHaveAttribute("href", `/projects/${project.slug}`);
    });
  });
});

vitest.mock("motion/react-client", () => ({
  div: ({
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    initial,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    whileInView,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    whileHover,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    transition,
    ...rest
  }: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any;
  }) => <div {...rest} />,
}));
