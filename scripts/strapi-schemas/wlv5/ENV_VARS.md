# WLV5 Strapi env vars (staging + production)

Per `STRAPI_INTEGRATION.md` reference table. Updated to support multi-env
deployment after staging is created (see `STAGING_SETUP.md`).

## Variable matrix

| Variable | Production | Staging | Used by |
|---|---|---|---|
| `STRAPI_BASE_URL` | `https://honorable-action-cc81d924ff.strapiapp.com` | `https://<staging-url>.strapiapp.com` | `src/lib/wlv5/fetch.ts` |
| `STRAPI_API_TOKEN` | prod read-only token | staging read-only token | Frontend Strapi fetches |
| `STRAPI_API_TOKEN_SEED` | prod full-access token (CI only) | staging full-access token | `scripts/seed-strapi-wlv5.ts` |
| `STRAPI_REVALIDATE_SECRET` | random 32+ char string | different random 32+ char string | `src/app/api/revalidate/route.ts` |
| `STRAPI_PREVIEW_SECRET` | random 32+ char string | different random 32+ char string | (Phase 7.2) draft preview route |

## Vercel setup (staging-by-default for previews)

This is the magic that gives us safe staging without code changes.

Vercel project → Settings → Environment Variables. For each variable above:

1. **Production scope:** set the prod value (used when deploying from `main`)
2. **Preview scope:** set the staging value (used when deploying from `feat/*`, `dev`, etc.)
3. **Development scope:** set the staging value (used in `vercel dev`)

That's it. After staging Strapi is live:
- PR previews automatically read from staging Strapi
- `dev` deploys automatically read from staging Strapi
- Production (`main` deploys) automatically read from production Strapi

No code branching, no env detection logic. Just Vercel scopes.

## Generating secrets

```powershell
# In PowerShell:
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 255 }))
```

Generate TWO different secrets — one for staging, one for prod. Never reuse.

## Local development setup

```env
# .env.local — always point local at STAGING, never prod
STRAPI_BASE_URL=https://<staging-url>.strapiapp.com
STRAPI_API_TOKEN=<staging-read-only-token>
STRAPI_API_TOKEN_SEED=<staging-full-access-token>
STRAPI_REVALIDATE_SECRET=<staging-secret>
```

`.env.local` is gitignored — never commit. Each dev maintains their own.

## Strapi webhook setup (one per environment)

### Production webhook

- **In Strapi admin** (production): Settings → Webhooks → Create new
- **URL:** `https://heroshealth.com/api/revalidate?secret=<PROD_REVALIDATE_SECRET>`
- **Events:** `entry.publish`, `entry.unpublish`, `entry.update`

### Staging webhook

- **In Strapi admin** (staging): Settings → Webhooks → Create new
- **URL:** `https://heros-health-frontend-git-dev-dev-a2a60cbb.vercel.app/api/revalidate?secret=<STAGING_REVALIDATE_SECRET>`
  - (This is the dev branch alias — auto-updates on every dev push)
- **Events:** `entry.publish`, `entry.unpublish`, `entry.update`

## Verification

After all env vars are set on Vercel + webhooks configured:

```powershell
# 1. Verify staging Strapi is reachable + token works
powershell -File scripts/probe-strapi-staging.ps1

# 2. Verify schema deployed to staging
powershell -File scripts/probe-strapi-wlv5.ps1
# (when probe-strapi-wlv5.ps1 supports -Base param, run with -Base $STAGING_URL)

# 3. Seed staging Strapi from current TS fixtures (DRY-RUN FIRST)
$env:STRAPI_BASE_URL = "https://<staging-url>.strapiapp.com"
$env:STRAPI_API_TOKEN = "<staging-full-access-token>"
npx tsx scripts/seed-strapi-wlv5.ts --dry-run

# 4. Once dry-run looks right, push:
npx tsx scripts/seed-strapi-wlv5.ts

# 5. Edit a value in staging Strapi admin → publish → confirm webhook
#    fires and Vercel Preview revalidates within 5s
```

## Production promotion (when staging looks good)

1. **Promote schema:** copy/git-push the same schema files to production Strapi
2. **Seed production:**
   ```powershell
   $env:STRAPI_BASE_URL = "https://honorable-action-cc81d924ff.strapiapp.com"
   $env:STRAPI_API_TOKEN = "<prod-full-access-token>"
   npx tsx scripts/seed-strapi-wlv5.ts --dry-run
   # if OK:
   npx tsx scripts/seed-strapi-wlv5.ts
   ```
3. **Merge `dev` → `main`** → Vercel production deploy automatically uses prod env vars
