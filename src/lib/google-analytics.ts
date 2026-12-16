import catalogue from "../../.lovable/events.json";
import { canTrack, readChoice } from "./consent";

let initialized = false;
type GoogleWindow = Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };

export function googleEvent(event: string, properties: Record<string, string | boolean>) {
  if (readChoice("analytics") !== "granted") return;
  const schemas = catalogue.events as Record<string, { properties_schema: { properties: Record<string, { type: string; enum?: string[] }> } }>;
  const schema = schemas[event]?.properties_schema.properties;
  const safe: Record<string, string | boolean> = {};
  if (!schema) return;
  for (const [key, rule] of Object.entries(schema)) {
    const value = properties[key];
    if (rule.type === "boolean" && typeof value === "boolean") safe[key] = value;
    if (typeof value === "string" && rule.enum?.includes(value)) safe[key] = value;
  }
  (window as GoogleWindow).gtag?.("event", event.replace(/^project\./, ""), safe);
}

export async function initializeGoogleAnalytics() {
  if (typeof window === "undefined") return;
  const id = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY"];
  if (typeof id !== "string" || !/^G-[A-Z0-9]+$/.test(id)) return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = readChoice("analytics") !== "granted";
  if (!(await canTrack("analytics")) || readChoice("analytics") !== "granted" || initialized) return;
  initialized = true;
  const target = window as GoogleWindow;
  target.dataLayer ??= [];
  target.gtag ??= function (..._args: unknown[]) { target.dataLayer!.push(arguments); };
  target.gtag("set", "developer_id.dZjgwMW", true);
  target.gtag("js", new Date());
  target.gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer ? new URL(document.referrer).origin : "",
    cookie_expires: 365 * 86400,
  });
  const script = document.createElement("script");
  script.defer = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  script.dataset["googleAnalytics"] = "true";
  document.head.appendChild(script);
}
