import { describe, expect, it } from "vitest";
import { buildPostHogEvent, postHogApiHost } from "./posthog";

describe("PostHog browser capture", () => {
  it("keeps the consulting_* event names and fixed categories", () => {
    const event = buildPostHogEvent({ event: "booking_click", route: "home", placement: "hero", source: "linkedin" });
    expect(event).toEqual({ event: "consulting_booking_click", properties: { route: "home", placement: "hero", source: "linkedin" } });
  });
  it("no longer disables GeoIP or sets its own anonymous ID", () => {
    const { properties } = buildPostHogEvent({ event: "page_view", route: "home", placement: "page", source: "direct" });
    expect(properties).not.toHaveProperty("$geoip_disable");
    expect(properties).not.toHaveProperty("distinct_id");
  });
  it("accepts only official Cloud ingestion hosts", () => {
    expect(postHogApiHost("https://us.i.posthog.com/")).toBe("https://us.i.posthog.com");
    expect(postHogApiHost("https://eu.i.posthog.com")).toBe("https://eu.i.posthog.com");
    expect(postHogApiHost("https://example.com")).toBeNull();
    expect(postHogApiHost(undefined)).toBeNull();
  });
});
