import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vitest } from "vitest";
import SkillsComp from "../components/SkillsComp";
import { skillsData } from "../Data/Data";
import type { Skill } from "../types/type";

const statusLabel: Record<Skill["status"], string> = {
  core: "Core",
  comfortable: "Comfortable",
  exploring: "Exploring",
};

const renderSkills = () =>
  render(
    <MemoryRouter>
      <SkillsComp />
    </MemoryRouter>
  );

describe("SkillsComp", () => {
  it("renders the ReusableTitle", () => {
    renderSkills();
    expect(screen.getByTestId("reusable-title")).toHaveTextContent("Skills");
  });

  it("renders all category headings", () => {
    renderSkills();
    expect(
      screen.getByRole("heading", { name: "Front-End Development" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Back-End Development" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Databases" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Other Tools & Technologies" })
    ).toBeInTheDocument();
  });

  it("renders every skill with evidence, status, and links", () => {
    renderSkills();

    const allSkills = [
      ...skillsData.frontendData,
      ...skillsData.backEndData,
      ...skillsData.databaseData,
      ...skillsData.otherToolsData,
    ];

    const skillCards = screen.getAllByTestId("skill-cards");

    allSkills.forEach((skill, index) => {
      const card = skillCards[index];
      const utils = within(card);

      expect(utils.getByText(skill.title)).toBeInTheDocument();
      expect(utils.getByText(statusLabel[skill.status])).toBeInTheDocument();
      expect(utils.getByText(skill.description)).toBeInTheDocument();

      skill.highlights.forEach((highlight) => {
        expect(utils.getByText(highlight)).toBeInTheDocument();
      });

      expect(utils.getByRole("link", { name: /docs/i })).toHaveAttribute(
        "href",
        skill.moreInfoLink
      );

      skill.usedIn?.forEach((project) => {
        expect(utils.getByRole("link", { name: project.label })).toHaveAttribute(
          "href",
          project.href
        );
      });
    });
  });

  it("filters skills by category", () => {
    renderSkills();

    const filterGroup = screen.getByRole("group", {
      name: "Filter skills by category",
    });

    fireEvent.click(within(filterGroup).getByRole("button", { name: "Databases" }));

    const cards = screen.getAllByTestId("skill-cards");
    expect(cards).toHaveLength(skillsData.databaseData.length);
    expect(screen.getByText(/4 skills/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Front-End Development" })
    ).not.toBeInTheDocument();
  });

  it("searches across skill names, highlights, and project evidence", () => {
    renderSkills();

    fireEvent.change(screen.getByRole("searchbox", { name: "Search skills" }), {
      target: { value: "Blueprint" },
    });

    const cards = screen.getAllByTestId("skill-cards");
    expect(cards.length).toBeGreaterThan(0);

    cards.forEach((card) => {
      expect(within(card).getByText("Blueprint")).toBeInTheDocument();
    });

    fireEvent.change(screen.getByRole("searchbox", { name: "Search skills" }), {
      target: { value: "no-such-skill" },
    });

    expect(screen.getByText(/No skills match/i)).toBeInTheDocument();
    expect(screen.queryAllByTestId("skill-cards")).toHaveLength(0);
  });

  it("shows the currently exploring section without percentages", () => {
    renderSkills();

    expect(
      screen.getByRole("heading", { name: "Currently exploring" })
    ).toBeInTheDocument();
    expect(screen.getAllByText("Python").length).toBeGreaterThan(0);
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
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
