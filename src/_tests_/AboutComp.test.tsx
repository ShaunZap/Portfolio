import { fireEvent, render, screen } from "@testing-library/react";
import AboutComp from "../components/AboutComp";
import { AboutData } from "../Data/Data";
import { describe, it, expect } from "vitest";

describe("AboutComp", () => {
  it('renders the ReusableTitle with text "About"', () => {
    render(<AboutComp />);
    expect(screen.getByTestId("reusable-title")).toHaveTextContent("About");
  });

  it("renders the profile image", () => {
    render(<AboutComp />);
    const image = screen.getByAltText("shaun-image");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", AboutData.profilePic);
  });

  it("renders the main description", () => {
    render(<AboutComp />);
    expect(screen.getByTestId("about-desc")).toHaveTextContent(
      AboutData.description.split("\n\n")[0]
    );
  });

  it("renders the hobbies subtitle and description", () => {
    render(<AboutComp />);
    expect(screen.getByText(/Side Quests/i)).toBeInTheDocument();
    expect(screen.getByTestId("hobbie-desc")).toHaveTextContent(
      AboutData.description2
    );
  });

  it("renders every hobby category and its five picks", () => {
    render(<AboutComp />);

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

  it("shows the availability, location, and currently building card", () => {
    render(<AboutComp />);
    expect(screen.getByText(AboutData.availability)).toBeInTheDocument();
    expect(screen.getByText(AboutData.location)).toBeInTheDocument();
    expect(screen.getByText(AboutData.currently)).toBeInTheDocument();
  });
});
