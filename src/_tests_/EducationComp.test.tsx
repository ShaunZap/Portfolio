import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vitest } from "vitest";
import EducationComp from "../components/EducationComp";
import { educationData } from "../Data/Data";

describe("EducationComp", () => {
  it('renders the ReusableTitle with text "Education"', () => {
    render(<EducationComp />);
    expect(screen.getByTestId("reusable-title")).toHaveTextContent("Education");
  });

  it("renders the academic summary and stats", () => {
    render(<EducationComp />);

    expect(
      screen.getByRole("heading", { name: "Four programmes, one direction." })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Academic ledger" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Credentials & coursework" })
    ).toBeInTheDocument();

    const stats = screen.getByText("Programmes").closest("dl");
    expect(stats).not.toBeNull();

    const utils = within(stats as HTMLElement);
    expect(
      utils.getByText(String(educationData.timelineData.length))
    ).toBeInTheDocument();
    expect(
      utils.getByText(String(educationData.certificationData.length))
    ).toBeInTheDocument();
  });

  it("renders every programme with institution, duration, GPA, and highlights", () => {
    render(<EducationComp />);

    educationData.timelineData.forEach((edu) => {
      const degree = screen.getByRole("heading", { name: edu.degree });
      const card = degree.closest(".edu-card");
      expect(card).not.toBeNull();

      const utils = within(card as HTMLElement);

      expect(
        utils.getByTestId(`${edu.degree}-${edu.institution}`)
      ).toHaveTextContent(edu.institution);
      expect(utils.getByText(edu.duration)).toBeInTheDocument();
      expect(utils.getByText(`CGPA ${edu.gpa}`)).toBeInTheDocument();
      expect(utils.getByText(edu.level)).toBeInTheDocument();

      edu.highlights.forEach((highlight) => {
        expect(utils.getByText(highlight)).toBeInTheDocument();
      });
    });
  });

  it("renders every credential as a compact chip with author and tags", () => {
    render(<EducationComp />);

    educationData.certificationData.forEach((cert, certIndex) => {
      expect(screen.getByText(cert.courseName)).toBeInTheDocument();
      expect(screen.getByText(cert.description)).toBeInTheDocument();

      const author = screen.getByTestId(`${certIndex}-${cert.authorName}`);
      expect(author).toHaveTextContent(cert.authorName);

      cert.tags.forEach((tag, tagIndex) => {
        expect(
          screen.getByTestId(`${tagIndex}-${tag}-${cert.courseName}`)
        ).toHaveTextContent(tag);
      });
    });
  });

  it("does not render the removed institution directory", () => {
    render(<EducationComp />);

    expect(screen.queryByTestId("institution-card")).not.toBeInTheDocument();
    expect(screen.queryByText(/visit website/i)).not.toBeInTheDocument();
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
