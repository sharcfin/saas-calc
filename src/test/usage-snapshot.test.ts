import { describe, expect, it } from "vitest";
import { USAGE_SNAPSHOT } from "@/lib/usage-snapshot";

describe("Published calculator usage snapshot", () => {
  it("counts successful-action visits, not the two calculator-entry visits in this window", () => {
    expect(USAGE_SNAPSHOT.visits).toBe(0);
    expect(USAGE_SNAPSHOT.event).toBe("project.calculator_interaction");
  });

  it("retains the exact seven-day applied scope instead of implying a lifetime count", () => {
    expect(USAGE_SNAPSHOT.from).toBe("2026-12-09T18:24:31Z");
    expect(USAGE_SNAPSHOT.to).toBe("2026-12-16T18:24:31Z");
    expect(Date.parse(USAGE_SNAPSHOT.to) - Date.parse(USAGE_SNAPSHOT.from)).toBe(
      168 * 60 * 60 * 1000,
    );
  });
});