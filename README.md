# Bryson Benjamin Portfolio

Hi! This is a full-stack portfolio workspace for [brysonbenjamin.com](https://brysonbenjamin.com), where I feel like making anything I feel like making.

## Stack

- Frontend: Vite SPA, React, TypeScript
- Runtime and package manager: Bun
- API: Hono on Bun
- Database: Drizzle ORM with Neon Postgres
- Frontend hosting: Cloudflare Pages
- Backend hosting: Render

## Workspace

```text
apps/
  web/      Vite SPA for Cloudflare Pages
  api/      Hono API for Render
packages/
  db/       Drizzle schema, Neon client, migrations
research/
  nfl-field-goal-pressure/   standalone Python project, not part of the Bun workspace
```

## Local Development

Install dependencies:

```bash
bun install
```

Run the frontend:

```bash
bun run dev:web
```

Run the API:

```bash
bun run dev:api
```

Create local env files from the examples:

```bash
cp apps/web/.env.example apps/web/.env
cp apps/api/.env.example apps/api/.env
cp packages/db/.env.example packages/db/.env
```

## Database

Set `DATABASE_URL` to the Neon connection string, then generate and run migrations:

```bash
bun run db:generate
bun run db:migrate
```

Both the Neon (Postgres) and D1 databases apply pending migrations automatically via GitHub Actions on push to `main`. See [docs/migrations.md](docs/migrations.md).

## Deployment Notes

`apps/web` deploys via Cloudflare Pages' native GitHub integration: connected directly to this repo, building automatically on every push to `main` (production) and posting a preview URL on every PR. Build settings live in the Cloudflare Pages dashboard (Settings → Builds & deployments), not in this repo — confirm the build command builds `apps/web` specifically (e.g. `bun install --frozen-lockfile && bun run --cwd apps/web build`) and the output/root directory account for the monorepo layout.

For a one-off manual deploy without waiting on Cloudflare's build, `bun run --cwd apps/web deploy` runs `wrangler pages deploy dist` against a local build.

### Hidden side pages

`/research`, `/resume`, `/log/:id` and `/sa-sa/playground` (plus `/papers/*` and `/resume/*` PDFs) are kept in the code but hidden from the public consulting site. Production redirects them to `/` via `apps/web/public/_redirects`, and the app only registers their routes in `vite dev` or when built with `VITE_ENABLE_PRIVATE_PAGES=true` (see `apps/web/src/config/privatePages.ts`). To bring one back, delete its lines in `_redirects` and lift it out of the `privatePagesEnabled` guard. `sitemap.xml` lists only `/`.

Render should deploy the API from the repository root using the included `render.yaml` Blueprint.
The Blueprint builds the shared database package, builds the API, starts `apps/api` with Bun, and checks `/health`.

Blueprint deeplink:

```text
https://dashboard.render.com/blueprint/new?repo=https://github.com/BrysonBenjamin/bryson-benjamin-portfolio
```

Recommended production domains:

- `brysonbenjamin.com` and `www.brysonbenjamin.com` for Cloudflare Pages
- `api.brysonbenjamin.com` for Render

## Linear Sync

The public feed is database-backed and syncs daily from Linear via a GitHub Actions workflow, mirroring only issues explicitly labeled `public-feed`.
See [docs/linear-sync.md](docs/linear-sync.md) for the schedule, public gate, storage model, and required env vars.

## Research recreation (Python)

`research/nfl-field-goal-pressure/` is a standalone `uv`-managed Python project recreating the NFL field goal thesis hosted on the site (`apps/web/public/papers/`) on refreshed nflverse data. It's intentionally outside the Bun workspace — its own venv, its own lockfile — and isn't built, deployed, or typechecked by anything above. See its own [README](research/nfl-field-goal-pressure/README.md) for setup and the working roadmap.

## Sa-Sa framework

The delivery contract, character guide, rendering decision, safety policy, architecture ADR, asset workflow, [page-author guide](docs/sa-sa/page-author-guide.md), and [agent gateway runbook](docs/sa-sa/agent-runbook.md) live in [docs/sa-sa](docs/sa-sa/). The web build validates the 100×100 Sa-Sa asset pack before bundling.

## Consulting analytics and meeting inquiries

The production site records fixed daily aggregate pageview and link-click counts in the existing Cloudflare D1 database (`consulting_analytics_daily`). No analytics cookies, visitor identifiers, raw URLs, referrer paths, form data or IP addresses are stored by the analytics code. Do Not Track and Global Privacy Control opt-outs are honored. Preview and local hosts are excluded.

Authenticated reporting: in the Cloudflare dashboard, open D1 → `brysonbenjamin-public` → Console. Query:

```sql
SELECT day, event, SUM(count) AS total
FROM consulting_analytics_daily
WHERE day >= date('now', '-29 days')
GROUP BY day, event
ORDER BY day DESC, event;
```

For outreach attribution, use `?utm_source=linkedin`, `?utm_source=email` or `?utm_source=outreach`. To compare source categories, group `count` by `source` and `event`. Clicks indicate interest, not confirmed meetings or unique visitors. There is no public reporting endpoint.

The hero and contact CTAs use the public Google Calendar appointment schedule. Set `VITE_CONSULTATION_BOOKING_URL` in the Cloudflare Pages production build environment to override the scheduling link; email remains available as a fallback.

PostHog web analytics: when `VITE_POSTHOG_KEY` (the project's publishable `phc_` ingestion token, never a personal API key) is set in the Cloudflare Pages build environment, the browser loads posthog-js on brysonbenjamin.com and captures `$pageview`, `$pageleave`, autocapture clicks and the `consulting_*` events with referrer, device and GeoIP data. `VITE_POSTHOG_HOST` defaults to `https://us.i.posthog.com`. It runs in cookieless mode (`cookieless_mode: "always"`, no person profiles), so it sets no cookies or local storage and counts visitors with a daily server-side hash; **Enable cookieless tracking** must be on in the PostHog project's web analytics settings or PostHog drops the events. Do Not Track and Global Privacy Control turn it off, as before. D1 remains the first-party aggregate count; the Pages Function no longer relays events to PostHog.
