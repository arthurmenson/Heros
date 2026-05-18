# Strapi Staging Environment Setup

This doc walks through standing up a Strapi staging environment so we can
dry-run schema deploys, content migrations, and CMS-editor workflows
WITHOUT touching production.

## Current state (probed 2026-05-17)

```
Production: https://honorable-action-cc81d924ff.strapiapp.com  ✅ live
Staging:    NONE                                                ❌ create
```

## Decision tree

### Option A — Strapi Cloud Pro plan with environments (recommended for production teams)

**Best for:** teams already on Pro tier or willing to upgrade. Native
multi-env support, single project to manage, push-button promote staging → prod.

| Pro | Con |
|---|---|
| One project, prod + staging in sync | Requires Pro plan (~$99/mo) |
| Push-button promote schemas/content | More expensive than Option B |
| Built-in env-var management per env | — |
| Same admin UI for both envs | — |

### Option B — Separate Strapi Cloud project for staging (cheap)

**Best for:** teams on Essential or Developer tier, or wanting strict
network isolation between envs. Two separate projects, two separate
admins.

| Pro | Con |
|---|---|
| Cheaper (~$15/mo for Essential x 2 = $30/mo) | Two projects to maintain |
| Total network isolation | Schemas don't auto-sync between envs |
| Content can't accidentally leak | Manual schema deploy to both |
| Different DBs (no risk of staging affecting prod) | Different admin accounts |

### Option C — Self-hosted staging (Docker / Render / Fly / etc.)

**Best for:** infra-savvy teams that already self-host other services.
Full control, lowest ongoing cost, but more ops work.

| Pro | Con |
|---|---|
| Full control of infra | You own the ops |
| Cheapest at scale | Manual SSL, backups, monitoring |
| Can be ephemeral (spin up per PR) | More moving parts |

**Recommendation:** Option A if budget allows; Option B otherwise.

---

## Option A — Strapi Cloud Pro setup (recommended)

### One-time setup (~15 min)

1. **Upgrade plan if needed:** Strapi Cloud dashboard → Project → Billing → Pro plan
2. **Create staging environment:**
   - Project dashboard → top-right env switcher → "Create environment"
   - Name: `staging`
   - Region: same as production (us-east-1 likely)
   - Database: separate DB (Strapi Cloud auto-provisions)
3. **Copy production environment to staging:** (Strapi Cloud has a "Clone from environment" option)
4. **Note the staging URL** — typically `<adjective>-<noun>-<hash>-staging.strapiapp.com` or
   similar; Strapi shows it in the env switcher
5. **Generate two API tokens in staging:**
   - **Read-only token** for frontend fetches (least privilege)
   - **Full-access token** for seed scripts (kept in CI secrets only)

### Add staging env vars (Vercel)

In Vercel dashboard → `heros-health-frontend` → Settings → Environment Variables:

| Variable | Production value | Preview value |
|---|---|---|
| `STRAPI_BASE_URL` | `https://honorable-action-cc81d924ff.strapiapp.com` | `https://<staging-url>.strapiapp.com` |
| `STRAPI_API_TOKEN` | prod read-only token | staging read-only token |
| `STRAPI_API_TOKEN_SEED` | prod full-access (CI only) | staging full-access (CI only) |
| `STRAPI_REVALIDATE_SECRET` | random32_prod | random32_staging |

The key insight: **Vercel "Preview" deployments (from feature branches and
`dev`) automatically use the Preview env vars,** so PRs and dev pull from
staging Strapi. Production deployments (from `main`) pull from
production Strapi.

This gives you safe staging-by-default for the entire `feat/* → dev`
workflow without any code changes.

### Local development (`.env.local`)

```env
STRAPI_BASE_URL=https://<staging-url>.strapiapp.com
STRAPI_API_TOKEN=<staging-read-only-token>
STRAPI_API_TOKEN_SEED=<staging-full-access-token>
STRAPI_REVALIDATE_SECRET=<staging-secret>
```

Devs should always point local at staging, never production.

---

## Option B — Separate Strapi Cloud project setup

### One-time setup (~30 min)

1. **Create new Strapi Cloud project:**
   - Strapi Cloud → "Create project"
   - Name: `heros-strapi-staging`
   - Plan: Developer (free 14 days, then ~$15/mo)
   - Region: same as production
2. **Copy schemas:** Once the new project is live, push the same
   schema files (`scripts/strapi-schemas/wlv5/`) to its repo
3. **Set up CI deploy:** ensure schema changes to the staging Strapi
   repo deploy automatically (Strapi Cloud auto-builds on git push)
4. **Generate API tokens** (same as Option A step 5)

### Add staging env vars (Vercel)

Same env var matrix as Option A. The `STRAPI_BASE_URL` Preview value
will be your new staging project's auto-generated subdomain.

### Local development

Same as Option A — point `.env.local` at the staging project.

---

## Option C — Self-hosted staging (Docker example)

Out of scope for this skill. If your team self-hosts, run a parallel
Strapi instance with its own DB and point Vercel Preview env vars at it.

---

## Verification (any option)

Once staging is up, run the probe script with `--env staging`:

```bash
powershell -File scripts/probe-strapi-staging.ps1
```

Should show your staging URL responding with 200 (or 404 for
unmigrated collections, which is expected).

Then run the schema-presence check:

```bash
powershell -File scripts/probe-strapi-wlv5.ps1 -Base https://<staging-url>
```

(Update `probe-strapi-wlv5.ps1` to accept `-Base` parameter — already
done in this PR.)

---

## Staging-first deploy workflow

After staging is set up, every Strapi schema change follows this path:

```
1. Edit schema files in scripts/strapi-schemas/wlv5/ (this repo)
   └→ PR + review

2. Push to Strapi staging repo / staging environment
   └→ Strapi auto-builds; verify in staging admin UI

3. Run seed script against staging:
   STRAPI_BASE_URL=<staging-url> npx tsx scripts/seed-strapi-wlv5.ts

4. Frontend Vercel Preview deploys auto-pull from staging
   └→ QA on PR preview URL

5. Once verified, promote schemas to production:
   - Option A (Pro): use Strapi Cloud's "Promote to production" button
   - Option B (separate): push the same schema files to prod Strapi repo

6. Run seed against production:
   STRAPI_BASE_URL=<prod-url> npx tsx scripts/seed-strapi-wlv5.ts

7. Merge PR → main → production deploy
```

---

## Webhook setup for staging

Repeat the Strapi webhook config in staging:

- **URL:** `https://heros-health-frontend-git-dev-dev-a2a60cbb.vercel.app/api/revalidate?secret=<STAGING_REVALIDATE_SECRET>`
  (this is the dev branch alias — auto-updates on every dev push)
- **Events:** `entry.publish`, `entry.unpublish`, `entry.update`

That way edits in staging Strapi instantly revalidate the staging frontend.

---

## Cost summary

| Option | Monthly cost | Setup time |
|---|---|---|
| A — Strapi Cloud Pro (env switching) | ~$99/mo (Pro plan includes prod + staging) | ~15 min |
| B — 2 Cloud projects (Essential x 2) | ~$30/mo | ~30 min |
| C — Self-hosted | $5-15/mo (Hetzner/Fly) + ops time | ~2-4 hr |

Pick the one that fits your team's infra strategy. **Default recommendation: A** for production teams (cleanest workflow, single source of truth).
