import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Component, type ReactNode } from "react";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import { track } from "@/lib/analytics";
import { AppStateProvider, useAppState } from "@/state/app-state";
import sample from "@/data/larkspur.json";
import type { Dataset } from "@/lib/types";

const COMPANY = "Quillmoor Secret Holdings";
const VALUE = 987654321;

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch(error: unknown) {
    reportLovableError(error, { boundary: "test" });
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

function LoadThenCrash() {
  const { dataset, setUserData } = useAppState();
  if (dataset.companyName !== COMPANY) {
    queueMicrotask(() =>
      setUserData({
        companyName: COMPANY,
        rows: (sample as Dataset).rows.map((r) => ({ ...r, revenue: VALUE })),
      }),
    );
    return null;
  }
  throw new Error("Render failed");
}

describe("privacy", () => {
  const captureException = vi.fn();
  const sendEvent = vi.fn();
  beforeEach(() => {
    localStorage.clear();
    window.__lovableEvents = { captureException, track: sendEvent };
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    captureException.mockReset();
    sendEvent.mockReset();
  });

  it("keeps entered company and financial values when reading the policy and returning", async () => {
    localStorage.setItem("saic:data:v1", JSON.stringify(sample));
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/inputs"] }),
      context: { queryClient: new QueryClient() },
    });
    await router.load();
    render(<RouterProvider router={router} />);
    fireEvent.change(screen.getByRole("textbox", { name: "Company name" }), {
      target: { value: "Harborline" },
    });
    const financialInput = screen.getAllByRole("spinbutton")[0];
    if (!financialInput) throw new Error("Missing financial input");
    const fieldLabel = financialInput.getAttribute("aria-label");
    if (!fieldLabel) throw new Error("Missing financial field label");
    fireEvent.change(financialInput, { target: { value: "7654321" } });
    const stored = localStorage.getItem("saic:data:v1");
    await act(async () => {
      fireEvent.click(
        within(screen.getByRole("banner")).getByRole("link", { name: "Data & Privacy" }),
      );
    });
    expect(router.state.location.pathname).toBe("/privacy");
    await act(async () => {
      await router.navigate({ to: "/inputs" });
    });
    expect(screen.getByRole("textbox", { name: "Company name" })).toHaveValue("Harborline");
    expect(screen.getAllByRole("spinbutton", { name: fieldLabel })[0]).toHaveValue(7654321);
    expect(localStorage.getItem("saic:data:v1")).toBe(stored);
  });

  it("error reports carry no inputs or company name while user data is loaded", async () => {
    await act(async () => {
      render(
        <AppStateProvider>
          <Boundary>
            <LoadThenCrash />
          </Boundary>
        </AppStateProvider>,
      );
    });
    expect(localStorage.getItem("saic:data:v1")).toContain(COMPANY);
    expect(captureException).toHaveBeenCalledTimes(1);
    const payload = JSON.stringify(captureException.mock.calls[0]?.slice(1));
    expect(payload).not.toContain(COMPANY);
    expect(payload).not.toContain(String(VALUE));
    expect(String((captureException.mock.calls[0]?.[0] as Error).message)).toBe("Render failed");
  });

  it("sends no analytics events when Global Privacy Control is on", () => {
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true, configurable: true });
    track("project.calculator_interaction", { action: "input_changed", own_data: true });
    expect(sendEvent).not.toHaveBeenCalled();
    Object.defineProperty(navigator, "globalPrivacyControl", { value: false, configurable: true });
    track("project.calculator_interaction", { action: "input_changed", own_data: true });
    expect(sendEvent).toHaveBeenCalledTimes(1);
  });
});
