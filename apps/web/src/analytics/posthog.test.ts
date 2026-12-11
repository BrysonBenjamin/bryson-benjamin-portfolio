import { describe, expect, it } from "vitest";
import { buildPostHogEvent, postHogIngestUrl } from "./posthog";

describe("PostHog relay", () => {
  it("transmits only the fixed categories and anonymous event ID", () => {
    const event = buildPostHogEvent({ event: "booking_click", route: "home", placement: "hero", source: "linkedin" }, "phc_test", "random-event-id");
    expect(event).toEqual({ api_key: "phc_test", event: "consulting_booking_click", distinct_id: "random-event-id", properties: { route: "home", placement: "hero", source: "linkedin", $process_person_profile: false, $geoip_disable: true } });
  });
  it("accepts only official Cloud ingestion hosts", () => {
    expect(postHogIngestUrl("https://us.i.posthog.com/")).toBe("https://us.i.posthog.com/i/v0/e/");
    expect(postHogIngestUrl("https://eu.i.posthog.com")).toBe("https://eu.i.posthog.com/i/v0/e/");
    expect(postHogIngestUrl("https://example.com")).toBeNull();
    expect(postHogIngestUrl(undefined)).toBeNull();
  });
});
