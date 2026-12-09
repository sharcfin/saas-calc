import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { PolicyMarkdown } from "@/components/calc/PolicyMarkdown";
import policy from "@/content/privacy-policy.md?raw";
import { pageHead } from "@/lib/head";
import { BENCHMARK_SOURCE, STAGES } from "@/lib/benchmarks";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () =>
    pageHead(
      "Data, Privacy & Use",
      "How Sharc protects your financial inputs, sources licensed SaaS benchmarks, and sets terms for using results and exports.",
      "/privacy",
    ),
  component: Privacy,
});

function Privacy() {
  const { hash } = useLocation();
  useEffect(() => {
    if (["privacy-security", "benchmark-sources", "terms-of-use"].includes(hash)) {
      document.getElementById(hash)?.focus({ preventScroll: true });
    }
  }, [hash]);
  const sectionClass =
    "scroll-mt-80 border-t border-border pt-6 focus-visible:outline-2 focus-visible:outline-ring lg:scroll-mt-48";
  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <h1 className="text-2xl font-semibold">Data, Privacy &amp; Use</h1>
      <nav aria-label="Policy sections" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <Link
          to="/privacy"
          hash="privacy-security"
          className="text-primary underline underline-offset-4"
        >
          Privacy &amp; security
        </Link>
        <Link
          to="/privacy"
          hash="benchmark-sources"
          className="text-primary underline underline-offset-4"
        >
          Benchmark sources
        </Link>
        <Link
          to="/privacy"
          hash="terms-of-use"
          className="text-primary underline underline-offset-4"
        >
          Terms of use
        </Link>
      </nav>
      <section
        id="privacy-security"
        tabIndex={-1}
        aria-labelledby="privacy-heading"
        className={sectionClass}
      >
        <h2 id="privacy-heading" className="mb-4 text-xl font-semibold">
          Privacy &amp; security
        </h2>
        <PolicyMarkdown source={policy} embedded />
      </section>
      <section
        id="benchmark-sources"
        tabIndex={-1}
        aria-labelledby="benchmark-heading"
        className={`${sectionClass} space-y-4 text-sm leading-relaxed`}
      >
        <h2 id="benchmark-heading" className="text-xl font-semibold">
          Benchmark sources
        </h2>
        <p>
          <a
            href="https://www.benchmarkit.ai/2026-saas-ai-native-metrics"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4"
          >
            {BENCHMARK_SOURCE.name}
          </a>
          , published by {BENCHMARK_SOURCE.publisher}, reports full-year 2025 data from{" "}
          {BENCHMARK_SOURCE.peerGroup}. Benchmarkit granted written permission to use these figures
          on December 3, 2026. Publisher reuse terms still apply.
        </p>
        <p>
          ARR cohorts group companies by annual recurring revenue:{" "}
          {STAGES.map((stage) => stage.label).join(", ")}. Select the cohort appropriate to your
          company; comparisons use that cohort when the report provides it.
        </p>
        <p>
          The median is the 50th percentile. The lower quartile (p25) is the 25th percentile and the
          upper quartile (p75) is the 75th percentile. These describe the reported peer
          distribution, not targets or guarantees. For lower-is-better metrics such as CAC payback
          and burn multiple, a lower numerical quartile represents better performance. Missing
          quartiles remain blank, never estimated.
        </p>
        <p>
          All stages means the report's combined population is used when a selected ARR cohort is
          unavailable or a metric is only reported for the whole population. If neither a usable
          cohort nor combined range exists, no benchmark band is shown. Sample sizes vary by metric.
        </p>
        <p>
          Compare periods and definitions before drawing conclusions. The calculator's
          trailing-period approximations may differ from the report's annual methodology. Framework
          metrics and fixed opportunity thresholds are not licensed peer benchmarks.
        </p>
        <Link to="/glossary" className="inline-block text-primary underline underline-offset-4">
          Metric definitions and calculation methods
        </Link>
      </section>
      <section
        id="terms-of-use"
        tabIndex={-1}
        aria-labelledby="terms-heading"
        className={`${sectionClass} space-y-4 text-sm leading-relaxed`}
      >
        <h2 id="terms-heading" className="text-xl font-semibold">
          Terms of use
        </h2>
        <ul className="list-disc space-y-3 pl-5">
          <li>
            Enter or import only aggregate company financial and operating inputs you are authorized
            to use. Do not include personal customer or employee records, credentials, or other
            sensitive individual-level data.
          </li>
          <li>
            Verify inputs, reconciliation warnings, formulas, periods, and results independently
            before relying on an analysis. This calculator is informational, not financial,
            accounting, legal, or investment advice. Benchmarks are context, not promises of
            performance.
          </li>
          <li>
            Handle CSV and board-summary exports securely. They may contain confidential company
            information. Store them in approved locations and share only with authorized recipients;
            exported files are outside the calculator's browser-storage protections.
          </li>
          <li>
            Respect Benchmarkit and other publishers' attribution and reuse terms. Our permission to
            display licensed benchmark figures does not grant you permission to redistribute them.
            All rights reserved. Using or reproducing the project's prompts, code base, or outputs
            requires written approval.
          </li>
        </ul>
      </section>
    </article>
  );
}
