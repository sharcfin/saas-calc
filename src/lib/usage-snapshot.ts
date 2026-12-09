/**
 * Manually refreshed from published-site analytics, never fetched by the app.
 * Query: SELECT uniqExact(session_id) AS visits FROM custom_events
 * WHERE is_bot = false AND event_name = 'project.calculator_interaction'
 * Use --last-hours 168 --json and copy the result and applied_scope together.
 * Each visit counts once, including example and own-data actions. GPC visits
 * are not recorded. This is a dated snapshot, not a live or lifetime total.
 */
export const USAGE_SNAPSHOT = {
  visits: 2,
  from: "2026-12-02T22:40:08Z",
  to: "2026-12-09T22:40:08Z",
  event: "project.calculator_interaction",
} as const;

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export const USAGE_PERIOD = `${dateFormat.format(new Date(USAGE_SNAPSHOT.from))} to ${dateFormat.format(new Date(USAGE_SNAPSHOT.to))}`;