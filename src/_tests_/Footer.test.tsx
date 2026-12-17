import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  within,
} from "@testing-library/react";
import Footer from "../components/Footer";
import { MemoryRouter } from "react-router-dom";

vi.mock("../components/sub-components/VisitorCount", () => ({
  default: () => <span data-testid="visitor-count">site visits 1,234</span>,
}));

const renderWithRouter = (ui: React.ReactElement) =>
  render(<MemoryRouter>{ui}</MemoryRouter>);

describe("Footer component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("renders the dock navigation and action buttons", () => {
    renderWithRouter(<Footer />);

    const nav = screen.getByRole("navigation", { name: "Footer navigation" });
    expect(nav).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Go to Home" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Go to Projects" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Go to About" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Go to Skills" })
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Open links and contact" })
    ).toBeInTheDocument();
    expect(screen.getByTestId("resume-icon")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View résumé" })).toHaveAttribute(
      "href",
      "/shaun_j_barreto_CV_2026.pdf"
    );
  });

  it("opens the links sheet with contact and elsewhere links", () => {
    renderWithRouter(<Footer />);

    fireEvent.click(
      screen.getByRole("button", { name: "Open links and contact" })
    );

    const dialog = screen.getByRole("dialog", { name: "Links & contact" });
    expect(dialog).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: /shaunjesusbarreto@gmail.com/i,
      })
    ).toHaveAttribute("href", "mailto:shaunjesusbarreto@gmail.com");
    const utils = within(dialog);
    expect(utils.getByText("GitHub")).toBeInTheDocument();
    expect(utils.getByText("LinkedIn")).toBeInTheDocument();
    expect(utils.getByText("Résumé")).toBeInTheDocument();
  });

  it("closes the links sheet with the close button and Escape", () => {
    renderWithRouter(<Footer />);

    fireEvent.click(
      screen.getByRole("button", { name: "Open links and contact" })
    );
    expect(
      screen.getByRole("dialog", { name: "Links & contact" })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close links" }));
    expect(
      screen.queryByRole("dialog", { name: "Links & contact" })
    ).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Open links and contact" })
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(
      screen.queryByRole("dialog", { name: "Links & contact" })
    ).not.toBeInTheDocument();
  });

  it("copies the contact email to the clipboard", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    renderWithRouter(<Footer />);
    fireEvent.click(
      screen.getByRole("button", { name: "Open links and contact" })
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy email address" }));

    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith("shaunjesusbarreto@gmail.com")
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "Email copied to clipboard."
    );
  });
});
