import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  glossaryTag,
  FRAMEWORK_METRICS,
  GLOSSARY_THRESHOLDS,
  glossaryMarkdown,
} from "@/lib/glossary";
import { METRICS } from "@/lib/definitions";
import { THRESHOLDS } from "@/lib/thresholds";

describe("Glossary metric classification", () => {
  it.each([
    "endingArr",
    "mrr",
    "netBurn",
    "runway",
    "revenuePerEmployee",
    "gpPerEmployee",
  ] as const)("leaves %s untagged", (id) => {
    expect(glossaryTag(id)).toBeNull();
  });
  it("classifies the six framework metrics in the shared definition config", () => {
    expect(FRAMEWORK_METRICS).toEqual([
      "peopleCostRatio",
      "resourceMix",
      "totalAiSpend",
      "aiCostRatio",
      "aiMarginDrag",
      "gmExAi",
    ]);
    for (const id of FRAMEWORK_METRICS) expect(glossaryTag(id)).toBe("Framework");
  });
  it("recognizes both overall and stage-specific published ranges", () => {
    expect(glossaryTag("grr")).toBe("Benchmarked");
    expect(glossaryTag("nrr")).toBe("Benchmarked");
    expect(glossaryTag("arrPerEmployee")).toBe("Benchmarked");
  });
});

describe("Glossary rule parity", () => {
  it("includes every opportunity threshold, including the severe magic number limit", () => {
    expect(GLOSSARY_THRESHOLDS.map((rule) => rule.id).sort()).toEqual(
      Object.keys(THRESHOLDS).sort(),
    );
    expect(GLOSSARY_THRESHOLDS.find((rule) => rule.id === "magicNumber")?.threshold).toBe(
      "under 0.75 (severe under 0.5)",
    );
    expect(GLOSSARY_THRESHOLDS.find((rule) => rule.id === "runway")?.threshold).toBe(
      "under 18 months",
    );
    for (const rule of GLOSSARY_THRESHOLDS)
      expect(rule.threshold).toContain(THRESHOLDS[rule.id].threshold);
  });
  it("keeps the reference document generated from all metric definitions", () => {
    const doc = readFileSync(path.resolve(__dirname, "../../docs/glossary.md"), "utf8");
    expect(doc).toBe(glossaryMarkdown());
    for (const metric of METRICS) expect(doc).toContain(metric.formula);
  });
});
