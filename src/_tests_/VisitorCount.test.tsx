import { act, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import VisitorCount from "../components/sub-components/VisitorCount";
import { resetVisitCounter } from "../Data/visitCounter";

const SESSION_KEY = "portfolio-visit-counted-v1";

function stubFetch(payload: unknown, ok = true) {
  const fetchMock = vi.fn(async () => ({
    ok,
    json: async () => payload,
  }));

  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function calledUrl(fetchMock: ReturnType<typeof stubFetch>, index: number) {
  const call = fetchMock.mock.calls[index] as unknown as [
    RequestInfo | URL,
  ];
  return String(call[0]);
}

describe("VisitorCount", () => {
  beforeEach(() => {
    resetVisitCounter();
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  it("shows the formatted count and counts once per session", async () => {
    const fetchMock = stubFetch({ value: 1234 });
    const { unmount } = render(<VisitorCount />);

    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("1,234")
    );

    expect(screen.getByRole("status")).toHaveTextContent("site visits");
    expect(calledUrl(fetchMock, 0)).toContain("/hit/");
    expect(sessionStorage.getItem(SESSION_KEY)).toBe("1");

    unmount();
    render(<VisitorCount />);

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("1,234")
    );
    expect(calledUrl(fetchMock, 1)).toContain("/get/");
  });

  it("shows a terminal placeholder while the request is in flight", async () => {
    let resolveFetch!: (value: unknown) => void;
    const fetchMock = vi.fn(
      () =>
        new Promise<unknown>((resolve) => {
          resolveFetch = resolve;
        })
    );
    vi.stubGlobal("fetch", fetchMock);

    render(<VisitorCount />);

    expect(screen.getByRole("status")).toHaveTextContent("···");

    await act(async () => {
      resolveFetch({
        ok: true,
        json: async () => ({ value: 42 }),
      });
    });

    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("42")
    );
  });

  it("renders nothing when the service is unreachable", async () => {
    const fetchMock = vi.fn(async () => {
      throw new Error("offline");
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<VisitorCount />);

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    await waitFor(() =>
      expect(screen.queryByRole("status")).not.toBeInTheDocument()
    );
  });

  it("renders nothing when the service returns an error", async () => {
    stubFetch({ error: "unavailable" }, false);

    render(<VisitorCount />);

    await waitFor(() =>
      expect(screen.queryByRole("status")).not.toBeInTheDocument()
    );
  });
});
