import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import CommandPalette from "../components/sub-components/CommandPalette";

const LocationProbe = () => {
  const location = useLocation();
  return <div data-testid="location">{location.pathname}</div>;
};

const renderPalette = (onClose = vi.fn()) => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <CommandPalette open onClose={onClose} />
      <Routes>
        <Route path="*" element={<LocationProbe />} />
      </Routes>
    </MemoryRouter>
  );

  return { onClose };
};

describe("CommandPalette", () => {
  it("renders nothing while closed", () => {
    render(
      <MemoryRouter>
        <CommandPalette open={false} onClose={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("lists pages, projects, and actions", () => {
    renderPalette();

    expect(
      screen.getByRole("dialog", { name: "Command palette" })
    ).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /Home/ })).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: /Blueprint/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: /Toggle theme/ })
    ).toBeInTheDocument();
  });

  it("filters commands and navigates with the keyboard", () => {
    renderPalette();

    fireEvent.change(screen.getByRole("combobox", { name: "Search commands" }), {
      target: { value: "skills" },
    });

    expect(screen.getAllByRole("option")).toHaveLength(1);
    expect(
      screen.getByRole("option", { name: /Skills/ })
    ).toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });

    expect(screen.getByTestId("location")).toHaveTextContent("/skills");
  });

  it("navigates to a project case study", () => {
    const { onClose } = renderPalette();

    fireEvent.click(screen.getByRole("option", { name: /Blueprint/ }));

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("location")).toHaveTextContent(
      "/projects/blueprint"
    );
  });

  it("closes on Escape", () => {
    const { onClose } = renderPalette();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("shows an empty state for unmatched searches", () => {
    renderPalette();

    fireEvent.change(screen.getByRole("combobox", { name: "Search commands" }), {
      target: { value: "zzzz-no-match" },
    });

    expect(screen.getByText(/No commands match/i)).toBeInTheDocument();
    expect(screen.queryAllByRole("option")).toHaveLength(0);
  });
});
