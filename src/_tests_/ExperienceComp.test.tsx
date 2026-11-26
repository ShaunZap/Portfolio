import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vitest } from "vitest";
import ExperienceComp from "../components/ExperienceComp";
import { experienceData } from "../Data/Data";

const renderExperience = () =>
  render(
    <MemoryRouter>
      <ExperienceComp />
    </MemoryRouter>
  );

describe("ExperienceComp", () => {
  it("renders the ReusableTitle", () => {
    renderExperience();
    expect(screen.getByTestId("reusable-title")).toHaveTextContent(
      "Experience"
    );
  });

  it("renders the intro and both availability states", () => {
    renderExperience();

    expect(
      screen.getByRole("heading", { name: "Work, in shipped increments." })
    ).toBeInTheDocument();
    expect(screen.getByText("Open to work")).toBeInTheDocument();
    expect(screen.getByText("Also available for freelance")).toBeInTheDocument();
  });

  it("renders each role with company, period, location, and mandate", () => {
    renderExperience();

    experienceData.forEach((exp) => {
      expect(screen.getByText(exp.companyName)).toBeInTheDocument();
      expect(screen.getByText(exp.jobDuration)).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: exp.jobTitle })
      ).toBeInTheDocument();
      expect(screen.getByText(exp.jobDescription)).toBeInTheDocument();
      expect(screen.getByText(exp.jobLocation)).toBeInTheDocument();
      expect(screen.getByText(exp.jobType)).toBeInTheDocument();
    });
  });

  it("renders owned work, shipped outcomes, and the stack", () => {
    renderExperience();

    expect(screen.getAllByRole("heading", { name: "Owned" })).toHaveLength(
      experienceData.length
    );
    expect(screen.getAllByRole("heading", { name: "Shipped" })).toHaveLength(
      experienceData.length
    );

    const roles = screen.getAllByRole("listitem");
    expect(roles.length).toBeGreaterThanOrEqual(experienceData.length);

    experienceData.forEach((exp, index) => {
      exp.owned.forEach((item) => {
        expect(screen.getByText(item)).toBeInTheDocument();
      });
      exp.shipped.forEach((item) => {
        expect(screen.getByText(item)).toBeInTheDocument();
      });
      exp.techStack.forEach((tech) => {
        expect(screen.getByTestId(`${index}+${tech}`)).toHaveTextContent(tech);
      });
    });
  });

  it("marks the current role and links to the case studies", () => {
    renderExperience();

    const currentRoles = experienceData.filter((exp) => exp.current);
    expect(screen.queryAllByText("Current")).toHaveLength(currentRoles.length);

    const projectsLink = screen.getByRole("link", { name: "start there" });
    expect(projectsLink).toHaveAttribute("href", "/projects");
  });

  it("renders only the roles that exist in the data", () => {
    renderExperience();

    const roleSheets = document.querySelectorAll(".exp-sheet");
    expect(roleSheets).toHaveLength(experienceData.length);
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
