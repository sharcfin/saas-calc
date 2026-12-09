import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/calc/AppShell";
import { METRICS } from "@/lib/definitions";
import { pageHead } from "@/lib/head";
import { SHOW_BENCHMARKS } from "@/lib/config";
import { BENCHMARK_SOURCE } from "@/lib/benchmarks";
import {
  BENCHMARK_SOURCE_LINE,
  CONVENTIONS,
  GLOSSARY_INTRO,
  GLOSSARY_THRESHOLDS,
  METRIC_READS,
  METRIC_ROUTES,
  glossaryTag,
} from "@/lib/glossary";

export const Route = createFileRoute("/glossary")({
  staticData: { sitemap: true },
  head: () => pageHead("SaaS Metrics Glossary", GLOSSARY_INTRO, "/glossary"),
  component: Glossary,
});

const cell = "min-w-0 break-words border-b border-border px-3 py-3 align-top text-sm";
const heading = "mt-8 mb-3 border-b border-border pb-2 text-lg font-semibold text-primary";

function Glossary() {
  return (
    <>
      <PageHeader title="Glossary" intro={GLOSSARY_INTRO} showCompany={false} />
      <h2 className={heading}>Conventions</h2>
      <dl className="divide-y divide-border">
        {CONVENTIONS.map(([term, meaning]) => (
          <div key={term} className="grid gap-1 py-3 text-sm md:grid-cols-[12rem_minmax(0,1fr)]">
            <dt className="font-semibold">{term}</dt>
            <dd>{meaning}</dd>
          </div>
        ))}
      </dl>
      <section id="framework" className="mt-6 space-y-2 text-sm">
        <h3 className="font-semibold">Tags</h3>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Benchmarked:</strong> compared with a published peer range. The source and its
            peer group appear on the tile.
          </li>
          <li>
            <strong>Framework:</strong> this calculator's method for measuring how revenue gets
            produced, across people, AI and systems. No public benchmark exists yet.
          </li>
          <li>
            <strong>No tag:</strong> a standard metric with no published peer range.
          </li>
        </ul>
        <p>
          <strong>Reading the benchmark position:</strong> tiles show Top quartile, Better than
          median, Worse than median or Bottom quartile. For CAC payback, CAC, burn multiple, opex
          per dollar of net new ARR and logo churn, lower is better.
        </p>
        <p>
          <strong>Resource classes:</strong> People, Outsourced, AI (product AI cost plus operating
          AI spend), Systems, and Other (paid media, facilities, travel).
        </p>
      </section>
      {Object.entries(METRIC_ROUTES).map(([module, path]) => (
        <section key={module} aria-label={module}>
          <h2 className={heading}>{module}</h2>
          <table className="hidden w-full table-fixed md:table">
            <colgroup>
              <col className="w-[18%]" />
              <col className="w-[20%]" />
              <col className="w-[25%]" />
              <col className="w-[15%]" />
              <col className="w-[22%]" />
            </colgroup>
            <thead>
              <tr>
                {["Metric", "Definition", "Formula", "Period", "What it tells you"].map((label) => (
                  <th key={label} scope="col" className={`${cell} text-left font-semibold`}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {METRICS.filter((metric) => metric.module === module).map((metric) => (
                <tr key={metric.id}>
                  <th scope="row" className={`${cell} text-left font-medium`}>
                    <Link to={path} hash={metric.id} className="text-primary hover:underline">
                      {metric.label}
                    </Link>
                    {glossaryTag(metric.id) ? (
                      <span className="mt-2 block w-fit rounded border border-border px-1.5 py-0.5 text-xs text-muted-foreground">
                        {glossaryTag(metric.id)}
                      </span>
                    ) : null}
                  </th>
                  <td className={cell}>{metric.definition}</td>
                  <td className={cell}>{metric.formula}</td>
                  <td className={cell}>
                    {metric.period}
                    {metric.id === "grossMargin" ? "; T12M shown in the tooltip" : ""}
                  </td>
                  <td className={cell}>{METRIC_READS[metric.id]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="grid gap-3 md:hidden">
            {METRICS.filter((metric) => metric.module === module).map((metric) => (
              <article
                key={metric.id}
                className="min-w-0 rounded-lg border border-border bg-surface p-4"
              >
                <h3 className="flex flex-wrap items-center gap-2 font-semibold">
                  <Link to={path} hash={metric.id} className="text-primary hover:underline">
                    {metric.label}
                  </Link>
                  {glossaryTag(metric.id) ? (
                    <span className="rounded border border-border px-1.5 py-0.5 text-xs font-normal text-muted-foreground">
                      {glossaryTag(metric.id)}
                    </span>
                  ) : null}
                </h3>
                <p className="mt-2 text-sm">{metric.definition}</p>
                <dl className="mt-3 space-y-2 text-sm">
                  {[
                    ["Formula", metric.formula],
                    [
                      "Period",
                      metric.period +
                        (metric.id === "grossMargin" ? "; T12M shown in the tooltip" : ""),
                    ],
                    ["What it tells you", METRIC_READS[metric.id]],
                  ].map(([label, text]) => (
                    <div key={label}>
                      <dt className="font-medium text-muted-foreground">{label}</dt>
                      <dd className="break-words">{text}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>
      ))}
      <section>
        <h2 className={heading}>Opportunity thresholds</h2>
        <p className="mb-3 text-sm">
          The Top efficiency opportunities panel flags a metric when it crosses one of these rules
          of thumb. They are fixed rules in the browser, with no AI.
        </p>
        <table className="w-full table-fixed">
          <thead>
            <tr>
              <th className={`${cell} text-left`} scope="col">
                Metric
              </th>
              <th className={`${cell} text-left`} scope="col">
                Flagged when
              </th>
            </tr>
          </thead>
          <tbody>
            {GLOSSARY_THRESHOLDS.map((rule) => (
              <tr key={rule.id}>
                <th scope="row" className={`${cell} text-left font-medium`}>
                  {rule.label}
                </th>
                <td className={cell}>{rule.threshold}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section>
        <h2 className={heading}>Benchmark sources</h2>
        <p className="mb-3 text-sm">
          <Link
            to="/privacy"
            hash="benchmark-sources"
            className="text-primary underline underline-offset-4"
          >
            Benchmark methodology and reuse terms
          </Link>
        </p>
        {SHOW_BENCHMARKS ? (
          <p className="text-sm">
            <a
              href={BENCHMARK_SOURCE.url}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              {BENCHMARK_SOURCE.name}
            </a>
            . {BENCHMARK_SOURCE_LINE}
          </p>
        ) : (
          <p className="text-sm">Peer benchmarks coming soon.</p>
        )}
      </section>
    </>
  );
}
