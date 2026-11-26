import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AboutComp from "../components/AboutComp";
import { AboutData } from "../Data/Data";
import { describe, it, expect } from "vitest";

const renderAbout = () =>
  render(
    <MemoryRouter>
      <AboutComp />
    </MemoryRouter>
  );

describe("AboutComp", () => {
  it('renders the ReusableTitle with text "About"', () => {
    renderAbout();
    expect(screen.getByTestId("reusable-title")).toHaveTextContent("About");
  });

  it("renders the profile image", () => {
    renderAbout();
    const image = screen.getByAltText("shaun-image");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", AboutData.profilePic);
  });

  it("renders the main description", () => {
    renderAbout();
    expect(screen.getByTestId("about-desc")).toHaveTextContent(
      AboutData.description.split("\n\n")[0]
    );
  });

  it("renders the hobbies subtitle and description", () => {
    renderAbout();
    expect(screen.getByText(/Side Quests/i)).toBeInTheDocument();
    expect(screen.getByTestId("hobbie-desc")).toHaveTextContent(
      AboutData.description2
    );
  });

  it("renders every hobby category and its five picks", () => {
    renderAbout();

    Object.values(AboutData.hobbies).forEach((category) => {
      fireEvent.click(screen.getByRole("tab", { name: category.title }));

      expect(screen.getByText(category.title)).toBeInTheDocument();
      category.items.forEach((item, index) => {
        const testId = `hobby-${item}-${index}-${category.title}`;
        const element = screen.getByTestId(testId);
        expect(element).toBeInTheDocument();
        expect(element).toHaveTextContent(item);
      });
    });
  });

  it("moves between hobby tabs with the arrow keys", () => {
    renderAbout();

    const [first, second] = Object.values(AboutData.hobbies);
    const firstTab = screen.getByRole("tab", { name: first.title });
    const secondTab = screen.getByRole("tab", { name: second.title });

    firstTab.focus();
    fireEvent.keyDown(firstTab, { key: "ArrowRight" });

    expect(secondTab).toHaveAttribute("aria-selected", "true");
    expect(secondTab).toHaveFocus();
  });

  it("shows the availability, location, and currently building card", () => {
    renderAbout();
    expect(screen.getByText(AboutData.availability)).toBeInTheDocument();
    expect(screen.getByText(AboutData.location)).toBeInTheDocument();
    expect(screen.getByText(AboutData.currently)).toBeInTheDocument();
  });
});
