import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vitest } from "vitest";
import NotificationPanel from "../components/NotificationPanel";
import SoundProvider from "../components/sub-components/SoundProvider";
import { changelog } from "../Data/changelog";

const renderHeader = () =>
  render(
    <MemoryRouter>
      <SoundProvider>
        <NotificationPanel />
      </SoundProvider>
    </MemoryRouter>
  );

describe("NotificationPanel", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("renders the title logo and both availability states", () => {
    renderHeader();

    expect(screen.getByText("Shaun Barreto")).toBeInTheDocument();
    expect(screen.getByText("Open to work")).toBeInTheDocument();
    expect(screen.getByText("Freelance")).toBeInTheDocument();
  });

  it("opens the command palette from the header button", () => {
    const onOpenCommandPalette = vitest.fn();

    render(
      <MemoryRouter>
        <SoundProvider>
          <NotificationPanel onOpenCommandPalette={onOpenCommandPalette} />
        </SoundProvider>
      </MemoryRouter>
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Open command palette" })
    );

    expect(onOpenCommandPalette).toHaveBeenCalledTimes(1);
  });

  it("opens the what's new changelog and records it as seen", () => {
    renderHeader();

    fireEvent.click(screen.getByRole("button", { name: "What's new" }));

    const dialog = screen.getByRole("dialog", { name: "What's new" });
    expect(dialog).toHaveTextContent(changelog[0].title);
    expect(dialog).toHaveTextContent(changelog[0].detail);
    expect(localStorage.getItem("portfolio-whats-new-seen")).toBe(
      changelog[0].id
    );

    fireEvent.click(screen.getByRole("button", { name: "Close what's new" }));
    expect(
      screen.queryByRole("dialog", { name: "What's new" })
    ).not.toBeInTheDocument();
  });

  it("toggles interface sounds from the header", () => {
    renderHeader();

    const soundButton = screen.getByRole("button", {
      name: "Interface sounds",
    });
    expect(soundButton).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(soundButton);

    expect(soundButton).toHaveAttribute("aria-pressed", "false");
    expect(localStorage.getItem("portfolio-interface-sound")).toBe("off");
  });

  it("switches the theme from the header", async () => {
    renderHeader();

    const themeButton = screen.getByRole("button", {
      name: /switch to (light|dark) theme/i,
    });
    fireEvent.click(themeButton);

    await waitFor(() =>
      expect(
        document.documentElement.getAttribute("data-theme")
      ).toBe("light")
    );
  });
});
