import raw from "@/data/benchmarks.json";
import { METRICS, DEF, type MetricId } from "./definitions";
import { getBand, STAGES, BENCHMARK_SOURCE, type BenchmarkKey } from "./benchmarks";
import { SHOW_BENCHMARKS } from "./config";
import { THRESHOLDS } from "./thresholds";

export const GLOSSARY_INTRO =
  "Every metric in the calculator, with its definition, formula, period, and what it tells you. Formulas match the app exactly.";
export const FRAMEWORK_METRICS = METRICS.filter((metric) => metric.framework).map(
  (metric) => metric.id,
);
export const CONVENTIONS = [
  ["T12M", "Trailing 12 months, ending in the selected month"],
  ["T3M", "Trailing three months"],
  [
    "Quarter",
    "The three months ending in the selected month; metrics that use sales and marketing spend compare it with the prior quarter's spend",
  ],
  ["Signs", "Contraction, churn, and costs are entered as positive numbers"],
  ["Churn timing", "Counted when the customer gives notice"],
  [
    "Fully loaded cost",
    "Salary, bonus, commissions, payroll taxes and benefits; stock-based compensation is shown separately",
  ],
  [
    "T12M approximation",
    "Inputs are company totals, so retention compares ARR 12 months ago with the last 12 months of expansion, contraction and churn. True cohort retention needs customer-level data",
  ],
  [
    "n/m (not meaningful)",
    "Shown when a metric cannot be calculated honestly, such as fewer than 13 months of data, no new customers in the quarter, zero churn for LTV, or a cash-flow-positive company for burn multiple. Each tile states the reason",
  ],
  ["ARR stage", "Sets which peer benchmark range applies"],
] as const;

export const METRIC_READS: Record<MetricId, string> = {
  endingArr: "The size of the recurring business today",
  arrGrowth: "How fast the business is compounding; the main driver of valuation at most stages",
  netNewArr: "The net result of selling, expanding and losing customers",
  mrr: "The monthly run rate, useful for cash planning",
  arrBridge: "Which movement is driving growth or holding it back",
  logoChurn: "How many customers leave, independent of their size",
  grr: "How durable the existing base is; capped at 100%",
  nrr: "Whether existing customers grow the business on their own; above 100% means they do",
  grossMargin: "How much of each revenue dollar funds sales, R&D and profit",
  cac: "What a new customer costs to acquire",
  cacPayback: "How long acquisition spend is tied up before it returns cash",
  magicNumber: "Whether more go-to-market spend is likely to pay off",
  ltv: "What a customer is worth over its expected life",
  ltvToCac: "Whether acquiring customers creates value; about 3x is a common floor",
  netBurn: "How much cash operations consumed",
  burnMultiple:
    "How efficiently cash turns into growth; above 2x usually calls for slowing spend or fixing go-to-market",
  runway: "How long until the company needs new capital or a lower burn",
  ruleOf40: "Whether growth and profitability together clear a common investor bar",
  fcfMargin: "How much cash each revenue dollar generates or consumes",
  opexPerNna: "The full cost of growth, including R&D and G&A",
  revenuePerEmployee: "Labor efficiency against reported revenue",
  arrPerEmployee: "Labor efficiency against the recurring base; the standard peer comparison",
  gpPerEmployee: "Labor efficiency adjusted for margin; fairer for AI-heavy products",
  peopleCostRatio: "How much of revenue goes to the team",
  resourceMix:
    "How the company produces its revenue: people, outsourced work, AI, systems, and other",
  totalAiSpend: "The full cost of AI, wherever it sits in the P&L",
  aiCostRatio: "How AI-intensive the business is",
  aiMarginDrag: "How much AI in the product compresses gross margin",
  gmExAi: "The margin to compare with classic SaaS; compare with T12M gross margin",
};

export function glossaryTag(id: MetricId): "Benchmarked" | "Framework" | null {
  if (FRAMEWORK_METRICS.includes(id)) return "Framework";
  if (!SHOW_BENCHMARKS || !(id in raw.metrics)) return null;
  return STAGES.some((stage) => getBand(id as BenchmarkKey, stage.id)) ? "Benchmarked" : null;
}

export const METRIC_ROUTES = {
  Growth: "/growth",
  Retention: "/retention",
  "Unit economics": "/unit-economics",
  "Efficiency and cash": "/efficiency",
  "Resource mix and AI": "/resource-mix",
} as const;

export const GLOSSARY_THRESHOLDS = Object.entries(THRESHOLDS).map(([id, rule]) => ({
  id: id as keyof typeof THRESHOLDS,
  label: DEF[id as keyof typeof THRESHOLDS].label,
  threshold: rule.threshold + ("severe" in rule ? ` (severe under ${rule.severe})` : ""),
}));

export const BENCHMARK_SOURCE_LINE = `${BENCHMARK_SOURCE.publisher}, ${BENCHMARK_SOURCE.name}, full-year 2025 data from ${BENCHMARK_SOURCE.peerGroup}, used with written permission. Ranges match the selected ARR stage; "All stages" marks a figure reported only for the full population.`;

/** Reference export generated from the same definitions and rules as the page. */
export function glossaryMarkdown(): string {
  const sections = Object.keys(METRIC_ROUTES).map((module) => {
    const entries = METRICS.filter((metric) => metric.module === module).map((metric) => {
      const tag = glossaryTag(metric.id);
      return `### ${metric.label}${tag ? ` (${tag})` : ""}\n\n${metric.definition}\n\n- Formula: ${metric.formula}\n- Period: ${metric.period}${metric.id === "grossMargin" ? "; T12M shown in the tooltip" : ""}\n- What it tells you: ${METRIC_READS[metric.id]}`;
    });
    return `## ${module}\n\n${entries.join("\n\n")}`;
  });
  return `# Glossary\n\n${GLOSSARY_INTRO}\n\n## Conventions\n\n${CONVENTIONS.map(([term, meaning]) => `- ${term}: ${meaning}`).join("\n")}\n\n${sections.join("\n\n")}\n\n## Opportunity thresholds\n\n${GLOSSARY_THRESHOLDS.map((rule) => `- ${rule.label}: ${rule.threshold}`).join("\n")}\n\n## Benchmark sources\n\n${SHOW_BENCHMARKS ? BENCHMARK_SOURCE_LINE : "Peer benchmarks coming soon."}\n`;
}
