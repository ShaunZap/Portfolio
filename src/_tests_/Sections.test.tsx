import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Sections from "../components/Sections";
import { sectionLinks } from "../Data/Data";

describe("Sections component", () => {
  it("renders all section links with correct name and navigation", () => {
    render(
      <MemoryRouter>
        <Sections />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("navigation", { name: "Section launcher" })
    ).toBeInTheDocument();
    expect(document.querySelectorAll(".section-card")).toHaveLength(
      sectionLinks.length
    );

    sectionLinks.forEach((section) => {
      expect(screen.getByText(section.name)).toBeInTheDocument();

      const link = screen.getByRole("link", { name: section.name });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", section.link);
    });
  });
});
