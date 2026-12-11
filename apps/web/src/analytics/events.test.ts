import { describe, expect, it } from "vitest";
import { classifySource, isAnalyticsPayload, routeForPath } from "./events";

describe("consulting analytics", () => {
  it("buckets referrals and never retains raw URLs or campaign text", () => {
    const origin = "https://brysonbenjamin.com";
    expect(classifySource("?utm_source=linkedin", "", origin)).toBe("linkedin");
    expect(classifySource("?utm_source=private-person", "", origin)).toBe("campaign");
    expect(classifySource("", "https://www.linkedin.com/in/example?private=1", origin)).toBe("linkedin");
    expect(classifySource("", "https://notlinkedin.com/anything", origin)).toBe("referral");
    expect(classifySource("", "https://www.brysonbenjamin.com/research", origin)).toBe("direct");
  });
  it("only records selected public routes", () => {
    expect(routeForPath("/")).toBe("home");
    expect(routeForPath("/resume")).toBe("resume");
    expect(routeForPath("/log/private")).toBeNull();
  });
  it("rejects arbitrary values and extra data", () => {
    const valid = { event: "email_click", route: "home", placement: "contact", source: "linkedin" };
    expect(isAnalyticsPayload(valid)).toBe(true);
    expect(isAnalyticsPayload({ ...valid, email: "example@example.com" })).toBe(false);
    expect(isAnalyticsPayload({ ...valid, source: "private-id" })).toBe(false);
    expect(isAnalyticsPayload({ ...valid, event: "page_view" })).toBe(false);
    expect(isAnalyticsPayload({ ...valid, event: "page_view", placement: "page" })).toBe(true);
  });
});
