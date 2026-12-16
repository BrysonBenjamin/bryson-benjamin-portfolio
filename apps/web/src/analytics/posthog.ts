import posthog from "posthog-js";
import type { AnalyticsPayload } from "./events";

const missingKeyMessage = "VITE_POSTHOG_KEY variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_POSTHOG_KEY is configured";

// The consulting_* events keep their names and fixed categories. Captured in the browser,
// they also carry the referrer, device, user agent and $pageview session context PostHog
// needs for geo, channels and bot filtering.
export function buildPostHogEvent(payload: AnalyticsPayload) {
  return {
    event: `consulting_${payload.event}`,
    properties: { route: payload.route, placement: payload.placement, source: payload.source },
  };
}

export function postHogApiHost(host: string | undefined): string | null {
  const normalized = host?.replace(/\/$/, "");
  if (normalized !== "https://us.i.posthog.com" && normalized !== "https://eu.i.posthog.com") return null;
  return normalized;
}

let started = false;
let warned = false;

// Project ingestion tokens are publishable; personal API keys must never be used here.
function postHogConfig() {
  const key = import.meta.env.VITE_POSTHOG_KEY;
  const host = postHogApiHost(import.meta.env.VITE_POSTHOG_HOST || "https://us.i.posthog.com");
  if (!key?.startsWith("phc_") || !host) {
    if (import.meta.env.DEV && !warned) { warned = true; console.error(missingKeyMessage); }
    return null;
  }
  return { key, host };
}

export function startPostHog(): boolean {
  if (started) return true;
  const config = postHogConfig();
  if (!config) return false;
  posthog.init(config.key, {
    api_host: config.host,
    // The 2026-08-30 defaults capture $pageview on every client-side route change, plus $pageleave.
    defaults: "2026-08-30",
    // No cookies or local storage: PostHog counts visitors with a daily server-side hash.
    // Requires "Enable cookieless tracking" in the project's web analytics settings.
    cookieless_mode: "always",
    person_profiles: "never",
    respect_dnt: true,
  });
  started = true;
  return true;
}

export function capturePostHogEvent(payload: AnalyticsPayload): void {
  if (!started) return;
  const { event, properties } = buildPostHogEvent(payload);
  try { posthog.capture(event, properties); } catch { /* Analytics is best effort. */ }
}

export function checkPostHogConfig(): void {
  postHogConfig();
}
