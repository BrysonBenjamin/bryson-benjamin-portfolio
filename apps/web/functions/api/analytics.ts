import { isAnalyticsPayload } from "../../src/analytics/events";

type Env = { PUBLIC_FEED_DB: D1Database };
const headers = { "Cache-Control": "no-store" };
const maximumBytes = 512;

export async function onRequestPost(context: { request: Request; env: Env }) {
  const { request, env } = context;
  const url = new URL(request.url);
  if (!["brysonbenjamin.com", "www.brysonbenjamin.com"].includes(url.hostname)) return new Response(null, { status: 204, headers });
  if (request.headers.get("Origin") !== url.origin || (request.headers.get("Sec-Fetch-Site") && request.headers.get("Sec-Fetch-Site") !== "same-origin")) {
    return new Response(null, { status: 403, headers });
  }
  if (request.headers.get("DNT") === "1" || request.headers.get("Sec-GPC") === "1") return new Response(null, { status: 204, headers });
  if (!request.headers.get("Content-Type")?.startsWith("application/json") || Number(request.headers.get("Content-Length")) > maximumBytes) return new Response(null, { status: 400, headers });
  // The body is limited before decoding, and the only accepted values are fixed categories.
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400, headers });
  const bytes = new Uint8Array(maximumBytes);
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (total + value.byteLength > maximumBytes) { await reader.cancel(); return new Response(null, { status: 413, headers }); }
      bytes.set(value, total);
      total += value.byteLength;
    }
    const payload: unknown = JSON.parse(new TextDecoder().decode(bytes.subarray(0, total)));
    if (!isAnalyticsPayload(payload)) return new Response(null, { status: 400, headers });
    if (!env.PUBLIC_FEED_DB) return new Response(null, { status: 503, headers });
    const day = new Date().toISOString().slice(0, 10);
    await env.PUBLIC_FEED_DB.prepare(`INSERT INTO consulting_analytics_daily (day, event, route, placement, source, count)
      VALUES (?, ?, ?, ?, ?, 1)
      ON CONFLICT(day, event, route, placement, source) DO UPDATE SET count = count + 1`)
      .bind(day, payload.event, payload.route, payload.placement, payload.source).run();
    return new Response(null, { status: 204, headers });
  } catch { return new Response(null, { status: 503, headers }); }
}
