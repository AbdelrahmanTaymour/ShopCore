# Deployment

ShopCore is deployed as two independently-hosted services:

- **`apps/api`** → [Railway](https://railway.com) — containerized via the repo's Dockerfile, backed by **Neon** (Postgres + pgvector) and **Upstash** (Redis)
- **`apps/web`** → [Vercel](https://vercel.com) — Next.js, root directory `apps/web`

## API — Railway

### Initial setup

1. New Project → Deploy from GitHub repo → select this repo
2. Railway may auto-create one service per app with a `package.json`/`Dockerfile` (it created both `web` and `api`); delete the `web` one — the frontend is deployed separately on Vercel
3. **Builder must be set explicitly.** Railway can silently fall back to its "Railpack" buildpack instead of the repo's Dockerfile, which doesn't know to run `prisma generate` before the TypeScript build (symptom: `Cannot find module '../generated/prisma/client'` plus cascading `tx` implicit-any errors). Fix: Service Settings → **Builder → Dockerfile**, path `apps/api/Dockerfile`, save, redeploy.
4. Add an `apt-get install -y openssl` step (or an OpenSSL-inclusive base image) to the Dockerfile — Alpine-based images can't detect the right libssl version for Prisma's query engine, which otherwise just prints a warning and defaults to `openssl-1.1.x` (usually harmless, but worth fixing for a clean log).
5. Set environment variables (see the table in `README.md`) in the service's **Variables** tab, including `DATABASE_URL` (Neon), `REDIS_URL` (Upstash), `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `JWT_SECRET`, `WEBHOOK_SIGNING_SECRET`, and **`FRONTEND_URL`** set to the real Vercel domain (not `localhost`) — this is what Stripe's `success_url`/`cancel_url` and product image URLs are built from.
6. **Watch paths**: scope the `api` service's watched paths to `apps/api/**` (plus any shared package it depends on) so frontend-only commits don't trigger a pointless backend rebuild.
7. Enable Railway's **"Wait for CI"** toggle on the service (Settings) so it only deploys once GitHub Actions' test job is green — this replaces a custom webhook-triggered deploy job entirely; `.github/workflows/ci.yml` only needs a `test` job.

### Migrations

Railway's pre-deploy command runs:

```
prisma migrate deploy
```

against the production Neon database automatically on every deploy — no manual migration step needed for ordinary schema changes. Watch the deploy log for a line like `N migrations found... No pending migrations to apply` (or confirmation that a new one applied) to sanity-check it actually picked up your latest migration.

### Seeding production data

Use Railway's **Console** tab on the `api` service (gives a shell inside the running container with production env vars already loaded) and run:

```bash
pnpm exec prisma db seed
```

⚠️ The seed script resets existing products/reviews/orders before reseeding — fine for a demo environment, destructive if run against real customer data.

### Stripe webhook (production)

Local development uses `stripe listen` to forward events — that's a dev-only tunnel. In production, register a real webhook endpoint in the [Stripe Dashboard](https://dashboard.stripe.com/webhooks) (matching Test/Live mode to whichever `STRIPE_SECRET_KEY` is deployed):

- Endpoint URL: `https://<your-railway-domain>/api/v1/webhooks/stripe`
- Event: `checkout.session.completed`
- Copy the endpoint's signing secret into Railway's `STRIPE_WEBHOOK_SECRET` variable

### Gotchas hit during this deployment

- **Neon cold-start timeouts**: Neon's serverless Postgres suspends when idle; the first connection attempt during a cold start can occasionally time out with `P1001: Can't reach database server`, failing that deploy. This is transient — redeploying (or pushing an empty commit) after Neon has had a moment to wake up typically succeeds on retry. If it persists across multiple attempts, check `DATABASE_URL` correctness and Neon project status directly, rather than assuming it's another cold start.
- **Stale cache after a direct-write reseed**: the seed script writes via `prisma.product.create()` directly, bypassing the API's normal `invalidatePattern("products:*")` call that runs on writes through the admin endpoints. Any product-list query cached _before_ a reseed (e.g. Home page's "New Arrivals"/"Top Selling") will keep serving stale data until that cache key naturally expires or is manually flushed in the Upstash console (`KEYS products:*` → delete, or `FLUSHDB` if the instance is dedicated to this app).

## Web — Vercel

### Initial setup

1. New Project → Import this GitHub repo
2. **Root Directory**: `apps/web`
3. Since this is a pnpm workspace monorepo, Vercel's install step needs to run from the repo root to resolve shared workspace packages — if the default install fails to see sibling packages, override **Install Command** to:
   ```
   cd ../.. && pnpm install
   ```
4. Environment variable: `NEXT_PUBLIC_API_URL` = `https://<your-railway-domain>/api/v1`
5. Deploy

### Static vs. dynamic rendering

Any Server Component page that doesn't read `searchParams`, cookies, or another dynamic API gets **statically generated once at build time** and will keep serving whatever data existed in the database _during that build_ — it does not re-fetch per request. This bit us on the Home page: it was pre-rendered against a single leftover smoke-test product and kept showing that after the real catalog was seeded, until `/shop` (which reads `searchParams` and is therefore dynamically rendered per request) showed the real data fine. Fix applied: added

```typescript
export const revalidate = 60;
```

to `apps/web/src/app/page.tsx`, so Home regenerates at most once a minute instead of staying frozen at build-time data. (`export const dynamic = "force-dynamic"` is an equivalent fix if always-fresh-per-request matters more than the caching benefit.)

## Zero-downtime limitation (honest disclosure)

Railway's deploys are **health-check-gated rolling restarts**, not a true blue-green or canary deployment: the new container must pass its health check before traffic shifts to it, which minimizes but does not fully eliminate a brief window of unavailability during a deploy (in-flight requests to the old container during the cutover can be dropped). For a production system with stricter uptime requirements, this would need a load balancer performing true blue-green traffic shifting, which Railway's free/trial tier does not provide.

## Rollback

**API (Railway)**: Deployments tab → find the last known-good deployment → three-dot menu → **Redeploy**. This re-runs that exact build/commit without requiring a `git revert` first (though a `git revert` + push is the more durable fix if the bad commit needs to stop being `HEAD` on `main`).

**Web (Vercel)**: Deployments tab → find the last known-good deployment → **Promote to Production** (instant, no rebuild needed — Vercel keeps built artifacts for prior deployments).

If a rollback is needed because of a **migration**, note that `prisma migrate deploy` is forward-only by default — rolling back the API code without also rolling back the schema can break if the reverted code expects a column/enum value a later migration removed. Check migration compatibility before rolling back API code past a migration boundary.
