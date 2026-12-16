import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { classifySource, isAnalyticsPayload, routeForPath } from "./events";
import type { AnalyticsPayload } from "./events";
import { capturePostHogEvent, checkPostHogConfig, startPostHog } from "./posthog";

function trackingAllowed() {
  const browser = navigator as Navigator & { globalPrivacyControl?: boolean };
  return ["brysonbenjamin.com", "www.brysonbenjamin.com"].includes(window.location.hostname)
    && browser.doNotTrack !== "1" && !browser.globalPrivacyControl;
}

function send(payload: AnalyticsPayload) {
  if (!trackingAllowed()) return;
  capturePostHogEvent(payload);
  void fetch("/api/analytics", { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload), keepalive: true, credentials: "omit" }).catch(() => { /* Analytics is best effort. */ });
}

export function AnalyticsTracker() {
  const { pathname } = useLocation();
  const source = useRef(classifySource(window.location.search, document.referrer, window.location.origin));
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    checkPostHogConfig();
    if (trackingAllowed()) startPostHog();
  }, []);

  useEffect(() => {
    const route = routeForPath(pathname);
    if (previousPath.current !== pathname && route) {
      send({ event: "page_view", route, placement: "page", source: source.current });
    }
    previousPath.current = pathname;
    if (!route) return;
    const handler = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-analytics]") : null;
      if (!target || !event.isTrusted) return;
      const payload = { event: target.dataset.analytics, placement: target.dataset.analyticsLocation,
        route, source: source.current };
      if (isAnalyticsPayload(payload)) send(payload);
    };
    document.addEventListener("click", handler, true);
    return () => document.removeEventListener("click", handler, true);
  }, [pathname]);
  return null;
}
