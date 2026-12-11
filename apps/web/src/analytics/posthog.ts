import type { AnalyticsPayload } from "./events";

// Project ingestion tokens are publishable; personal API keys must never be used here.
export function buildPostHogEvent(payload: AnalyticsPayload, projectKey: string, distinctId: string) {
  return {
    api_key: projectKey,
    event: `consulting_${payload.event}`,
    distinct_id: distinctId,
    properties: {
      route: payload.route,
      placement: payload.placement,
      source: payload.source,
      $process_person_profile: false,
      $geoip_disable: true,
    },
  };
}

export function postHogIngestUrl(host: string | undefined): string | null {
  const normalized = host?.replace(/\/$/, "");
  if (normalized !== "https://us.i.posthog.com" && normalized !== "https://eu.i.posthog.com") return null;
  return `${normalized}/i/v0/e/`;
}

export async function relayPostHogEvent(payload: AnalyticsPayload, projectKey?: string, host?: string): Promise<void> {
  const endpoint = postHogIngestUrl(host);
  if (!projectKey?.startsWith("phc_") || !endpoint) return;
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildPostHogEvent(payload, projectKey, crypto.randomUUID())),
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) console.warn("Consulting analytics relay rejected an event.");
  } catch { console.warn("Consulting analytics relay unavailable."); }
}
