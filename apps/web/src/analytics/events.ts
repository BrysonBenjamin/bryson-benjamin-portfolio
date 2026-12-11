export const analyticsEvents = ["page_view", "services_click", "work_click", "contact_intent", "email_click", "booking_click", "resume_click", "linkedin_click", "github_click"] as const;
export const analyticsRoutes = ["home", "resume", "research"] as const;
export const analyticsLocations = ["page", "header", "hero", "contact", "about", "footer"] as const;
export const analyticsSources = ["direct", "linkedin", "github", "email", "outreach", "search", "referral", "campaign"] as const;
export type AnalyticsEvent = (typeof analyticsEvents)[number];
export type AnalyticsRoute = (typeof analyticsRoutes)[number];
export type AnalyticsLocation = (typeof analyticsLocations)[number];
export type AnalyticsSource = (typeof analyticsSources)[number];
export type AnalyticsPayload = { event: AnalyticsEvent; route: AnalyticsRoute; placement: AnalyticsLocation; source: AnalyticsSource };

export function routeForPath(path: string): AnalyticsRoute | null {
  if (path === "/") return "home";
  if (path === "/resume") return "resume";
  if (path === "/research") return "research";
  return null;
}

export function classifySource(search: string, referrer: string, ownOrigin: string): AnalyticsSource {
  const utm = new URLSearchParams(search).get("utm_source")?.toLowerCase();
  if (utm) {
    if (utm === "linkedin" || utm === "github" || utm === "email" || utm === "outreach") return utm;
    if (["google", "bing", "duckduckgo", "search"].includes(utm)) return "search";
    return "campaign";
  }
  if (!referrer) return "direct";
  try {
    const url = new URL(referrer);
    const host = url.hostname.toLowerCase();
    const is = (domain: string) => host === domain || host.endsWith(`.${domain}`);
    if (url.origin === ownOrigin || is("brysonbenjamin.com")) return "direct";
    if (is("linkedin.com") || is("lnkd.in")) return "linkedin";
    if (is("github.com")) return "github";
    if (is("google.com") || is("bing.com") || is("duckduckgo.com") || is("search.yahoo.com")) return "search";
    return "referral";
  } catch { return "direct"; }
}

export function isAnalyticsPayload(value: unknown): value is AnalyticsPayload {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const v = value as Record<string, unknown>;
  const has = (allowed: readonly string[], key: unknown) => typeof key === "string" && allowed.includes(key);
  return Object.keys(v).length === 4 && has(analyticsEvents, v.event) && has(analyticsRoutes, v.route)
    && has(analyticsLocations, v.placement) && has(analyticsSources, v.source)
    && (v.event === "page_view" ? v.placement === "page" : v.placement !== "page");
}
