# Strapi Staging Setup Checklist

Step-by-step list to walk through after deciding on Option A / B / C
in `STAGING_SETUP.md`. Print this, check off as you go.

## Pre-flight

- [ ] Decided on staging option (A / B / C — see STAGING_SETUP.md)
- [ ] Have Strapi Cloud login credentials
- [ ] Have Vercel admin access for `heros-health-frontend` project
- [ ] Have current production Strapi base URL: `https://honorable-action-cc81d924ff.strapiapp.com`
- [ ] Have production STRAPI_API_TOKEN in Windows User env (verified via `verify-figma-token.ps1`-style probe)

## Step 1 — Create staging Strapi environment

**Option A (Pro plan with environments):**
- [ ] Strapi Cloud → Project → top-right env switcher → "Create environment"
- [ ] Name: `staging`
- [ ] Region: same as production
- [ ] Clone from production environment (gives you the same schemas baseline)
- [ ] Wait for build to complete (~5 min)
- [ ] Note the staging URL (typically `<adjective>-<noun>-<hash>-staging.strapiapp.com`)

**Option B (separate Cloud project):**
- [ ] Strapi Cloud → "Create new project"
- [ ] Name: `heros-strapi-staging`
- [ ] Plan: Developer (free for 14 days) or Essential
- [ ] Region: same as production
- [ ] Wait for provisioning (~5 min)
- [ ] Note the staging URL
- [ ] Repo: copy the production Strapi project's repo as a starting point

**Option C (self-hosted):**
- [ ] Spin up a server (Hetzner / Fly / Render / etc.)
- [ ] Install Strapi: `npx create-strapi-app@latest heros-strapi-staging`
- [ ] Set up Postgres + S3 for media
- [ ] Configure DNS + SSL
- [ ] Note the staging URL

## Step 2 — Generate API tokens (in staging admin)

- [ ] Staging Strapi admin → Settings → API Tokens → Create new
  - [ ] Name: `nextjs-frontend-readonly`
  - [ ] Type: Read-only
  - [ ] Duration: Unlimited (or 90 days with rotation)
  - [ ] Copy token (you can only see it once)
- [ ] Create second token:
  - [ ] Name: `seed-script-fullaccess`
  - [ ] Type: Full Access
  - [ ] Duration: 30 days
  - [ ] Copy token

## Step 3 — Set Vercel Preview env vars

In Vercel dashboard → `heros-health-frontend` → Settings → Environment Variables:

- [ ] `STRAPI_BASE_URL` (Preview scope): `https://<staging-url>.strapiapp.com`
- [ ] `STRAPI_API_TOKEN` (Preview scope): staging read-only token
- [ ] `STRAPI_REVALIDATE_SECRET` (Preview scope): generate new random 32-char string
- [ ] Verify Production scope still has production values (don't overwrite!)

## Step 4 — Set local `.env.local`

In your local Heros frontend repo:

- [ ] Edit `.env.local` (create if missing — already gitignored)
- [ ] Add:
  ```
  STRAPI_BASE_URL=https://<staging-url>.strapiapp.com
  STRAPI_API_TOKEN=<staging-readonly-token>
  STRAPI_API_TOKEN_SEED=<staging-fullaccess-token>
  STRAPI_REVALIDATE_SECRET=<staging-secret>
  ```

## Step 5 — Deploy schemas to staging Strapi

The active path uses production Strapi with Draft/Publish (see
STAGING_VIA_DRAFT_PUBLISH.md). The repo is
**https://github.com/arthurmenson/Heros_Strapi_prod** (private, default
branch `main`).

- [ ] One-time: clone the Strapi project repo next to Heros_Main:
  ```bash
  cd ../        # move out of Heros_Main
  git clone git@github.com:arthurmenson/Heros_Strapi_prod.git
  ```
- [ ] Run the automation script from Heros_Main:
  ```bash
  bash scripts/strapi-schemas/wlv5/DEPLOY.sh
  ```
  This copies the schemas + creates a branch + opens a PR on
  Heros_Strapi_prod. Review + merge the PR.
- [ ] OR manual copy:
  ```bash
  cp -r scripts/strapi-schemas/wlv5/api/weight-loss-v5 ../Heros_Strapi_prod/src/api/
  cp scripts/strapi-schemas/wlv5/components/block/wlv5-*.json ../Heros_Strapi_prod/src/components/block/
  cp scripts/strapi-schemas/wlv5/components/shared/wlv5-*.json ../Heros_Strapi_prod/src/components/shared/
  cd ../Heros_Strapi_prod
  git checkout -b feat/add-weight-loss-v5
  git add src/api/weight-loss-v5 src/components/block/wlv5-*.json src/components/shared/wlv5-*.json
  git commit -m "feat: add weight-loss-v5 single-type schema + 23 components"
  git push -u origin feat/add-weight-loss-v5
  gh pr create --repo arthurmenson/Heros_Strapi_prod --base main --head feat/add-weight-loss-v5 \
    --title "feat: add weight-loss-v5 single-type schema" \
    --body "Mirrors v2/v3/v4 pattern."
  ```
- [ ] Merge the PR in Heros_Strapi_prod
- [ ] Strapi Cloud auto-builds (~3-5 min)
- [ ] Verify build success in Strapi Cloud dashboard

## Step 6 — Verify schema in staging

In the Heros frontend repo, run the probe with staging URL:

```powershell
$env:STRAPI_BASE_URL = "https://<staging-url>.strapiapp.com"
$env:STRAPI_API_TOKEN = "<staging-readonly-token>"
powershell -File scripts/probe-strapi-wlv5.ps1
```

- [ ] Output shows `api::weight-loss-v5.weight-loss-v5` in the type list
- [ ] `/api/weight-loss-v5` returns 200 (or similar — even empty content is OK at this point)

## Step 7 — Seed staging Strapi

```powershell
# Dry-run first
$env:STRAPI_BASE_URL = "https://<staging-url>.strapiapp.com"
$env:STRAPI_API_TOKEN_SEED = "<staging-fullaccess-token>"
npx tsx scripts/seed-strapi-wlv5.ts --dry-run

# Review the payload printed to stdout. Looks right? Run for real:
npx tsx scripts/seed-strapi-wlv5.ts
```

- [ ] Dry-run output looks structurally correct
- [ ] Real run prints `✓ Seeded /api/weight-loss-v5` with a document ID
- [ ] Open staging Strapi admin and confirm Weight loss v5 entry has all 15 blocks populated

## Step 8 — Wire staging webhook

In staging Strapi admin → Settings → Webhooks → Create new:

- [ ] Name: `Next.js revalidate (wlv5 staging)`
- [ ] URL: `https://heros-health-frontend-git-dev-dev-a2a60cbb.vercel.app/api/revalidate?secret=<staging-secret>`
- [ ] Events: check `entry.publish`, `entry.unpublish`, `entry.update`
- [ ] Save

## Step 9 — End-to-end test

- [ ] In staging Strapi admin: edit the Hero headline (e.g., change "actually" to "REALLY")
- [ ] Click Publish
- [ ] Within 5 seconds, the dev branch alias preview URL reflects the change:
  `https://heros-health-frontend-git-dev-dev-a2a60cbb.vercel.app/weight-loss-v5`
- [ ] Wait — **this only works AFTER the follow-up PR that flips page.tsx to call `getWlv5Content()`.**
  Until then, the page reads from TS fixtures and ignores Strapi.

## Step 10 — Document the staging URL

Once staging is up, update the manifest:

- [ ] Edit `src/content/weight-loss-v5.figma-manifest.json`
- [ ] Add `strapiStagingUrl: "https://<staging-url>.strapiapp.com"`
- [ ] Update `strapiStatus` to `"staging-deployed-pending-page-flip"`

## Step 11 — Open the page.tsx flip PR

Now the actual page can switch to fetch from Strapi. Open follow-up PR:

- [ ] Branch: `feat/wlv5-strapi-fetch-swap`
- [ ] Change: page.tsx becomes async, calls `getWlv5Content()`, metadata becomes `generateMetadata()`
- [ ] Preview deployment auto-pulls from STAGING via Preview-scope env vars
- [ ] Verify staging Strapi edits propagate to preview within 5s
- [ ] Once verified, merge → dev → preview still uses staging
- [ ] When ready: promote schemas + content to production Strapi (see Step 12)

## Step 12 — Promote to production

Once you're confident in staging:

- [ ] Copy schema files into production Strapi repo (same files, different repo)
- [ ] Push + wait for Strapi Cloud auto-build
- [ ] Run seed against production:
  ```powershell
  $env:STRAPI_BASE_URL = "https://honorable-action-cc81d924ff.strapiapp.com"
  $env:STRAPI_API_TOKEN_SEED = "<prod-fullaccess-token>"
  npx tsx scripts/seed-strapi-wlv5.ts --dry-run
  # if OK, run for real
  npx tsx scripts/seed-strapi-wlv5.ts
  ```
- [ ] Configure production webhook (same as staging but URL is `https://heroshealth.com/api/revalidate?secret=<prod-secret>`)
- [ ] Merge `dev` → `main` → production deploy uses Production env vars → reads from prod Strapi

---

**Estimated time end-to-end:** 60-90 min once you start (most of it waiting
for Strapi Cloud builds + Vercel redeploys).

**Estimated cost:**
- Option A: ~$99/mo (Pro plan)
- Option B: ~$30/mo (2× Essential)
- Option C: ~$10/mo (self-hosted)
