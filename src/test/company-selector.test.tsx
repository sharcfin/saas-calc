import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { getSample } from "@/lib/samples";

beforeEach(() => localStorage.clear());
afterEach(() => cleanup());

async function openPage(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient: new QueryClient() },
  });
  await router.load();
  render(<RouterProvider router={router} />);
  return within(screen.getByRole("banner"));
}

describe("Shared example-company selector", () => {
  it("changes dashboard data and remembers each example without writing own data", async () => {
    const header = await openPage("/board-summary");
    const select = header.getByRole("combobox", { name: "Example company" });
    fireEvent.change(select, { target: { value: "stillwater" } });
    expect(screen.getByTitle("Stillwater")).toBeInTheDocument();
    expect(
      within(header.getByRole("combobox", { name: "Period end month" })).getAllByRole("option"),
    ).toHaveLength(10);
    expect(localStorage.getItem("saic:sample:v1")).toBe("stillwater");
    fireEvent.change(select, { target: { value: "copperline" } });
    expect(screen.getByTitle("Copperline")).toBeInTheDocument();
    expect(
      within(header.getByRole("combobox", { name: "Period end month" })).getAllByRole("option"),
    ).toHaveLength(13);
    expect(localStorage.getItem("saic:sample:v1")).toBe("copperline");
    expect(localStorage.getItem("saic:data:v1")).toBeNull();
  });

  it("keeps uploaded company data intact instead of offering a misleading sample switch", async () => {
    const own = JSON.stringify({ ...getSample("larkspur").dataset, companyName: "Harborline" });
    localStorage.setItem("saic:data:v1", own);
    const header = await openPage("/board-summary");
    expect(header.queryByRole("combobox", { name: "Example company" })).not.toBeInTheDocument();
    expect(header.getByText("Harborline")).toBeInTheDocument();
    expect(localStorage.getItem("saic:data:v1")).toBe(own);
  });
});
