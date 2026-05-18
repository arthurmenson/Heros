# Staging via Strapi Draft/Publish — chosen approach

**Status:** ✅ chosen (2026-05-17) — uses the existing production Strapi
with no new infrastructure. Cost: $0 additional. Setup time: ~20 min
(schema deploy only).

This replaces the multi-environment approach documented in `STAGING_SETUP.md`.
That doc is retained for reference / future scaling but is not the active path.

## How it works

The existing **production** Strapi instance at `honorable-action-cc81d924ff.strapiapp.com`
serves both "staging" and "production" content via Strapi v5's native
Draft/Publish workflow.

```
Editor flow:
  1. Edit content in Strapi admin
  2. Save (creates a Draft, NOT visible to public)
  3. Click "Preview" button in admin → opens Vercel Preview URL with
     ?secret=... — Next.js enables draftMode → page fetches drafts
  4. Test the preview, iterate
  5. When ready, click "Publish" in Strapi admin
  6. Webhook fires → Next.js revalidates → public site shows new content

Frontend behavior:
  - Public visits → fetch published content (default)
  - Preview link with draftMode cookie → fetch draft content
  - Both paths fall back to TS fixtures if Strapi is down
```

The schema already has `draftAndPublish: true` enabled in our scaffold.
No code change required — `src/lib/wlv5/fetch.ts` is already draft-mode
aware.

## What's already in place (this PR)

✅ Schema files (`scripts/strapi-schemas/wlv5/`) with `draftAndPublish: true`
✅ Fetch wrapper (`src/lib/wlv5/fetch.ts`) reads draftMode and adjusts query
✅ Preview route (`src/app/api/preview/route.ts`) toggles draftMode + redirect
✅ Preview-exit route (`src/app/api/preview-exit/route.ts`) clears draftMode
✅ Webhook handler (`src/app/api/revalidate/route.ts`) for publish events
✅ Seed script (`scripts/seed-strapi-wlv5.ts`) for first-time content load

## Setup steps (20 min)

### 1. Deploy schema files to production Strapi (~5 min)

The Strapi project repo is **https://github.com/arthurmenson/Heros_Strapi_prod**
(private). Default branch: `main`. Strapi Cloud auto-builds on push.

```bash
# One-time: clone the Strapi repo next to Heros_Main locally
cd ../          # move out of Heros_Main into the parent directory
git clone git@github.com:arthurmenson/Heros_Strapi_prod.git
cd Heros_Strapi_prod

# Or use the automation script (from Heros_Main root):
bash scripts/strapi-schemas/wlv5/DEPLOY.sh
# (script clones the repo if absent, copies the schemas, opens a PR)
```

Manual approach if you prefer:

```bash
# From Heros_Main repo root:
cp -r scripts/strapi-schemas/wlv5/api/weight-loss-v5 ../Heros_Strapi_prod/src/api/
cp scripts/strapi-schemas/wlv5/components/block/wlv5-*.json ../Heros_Strapi_prod/src/components/block/
cp scripts/strapi-schemas/wlv5/components/shared/wlv5-*.json ../Heros_Strapi_prod/src/components/shared/

# Then commit + push in the Strapi repo:
cd ../Heros_Strapi_prod
git checkout -b feat/add-weight-loss-v5
git add src/api/weight-loss-v5 src/components/block/wlv5-*.json src/components/shared/wlv5-*.json
git commit -m "feat: add weight-loss-v5 single-type schema + 23 components"
git push -u origin feat/add-weight-loss-v5

# Open PR on GitHub:
gh pr create --repo arthurmenson/Heros_Strapi_prod \
  --base main --head feat/add-weight-loss-v5 \
  --title "feat: add weight-loss-v5 single-type schema" \
  --body "Mirrors v2/v3/v4 pattern. See Heros_Main:scripts/strapi-schemas/wlv5/README.md for context."
```

After merge, Strapi Cloud auto-builds in ~3 min. Verify build succeeded
in Strapi Cloud dashboard.

### 2. Generate API tokens (~2 min)

In production Strapi admin:

- **Read-only token** (for frontend public-content fetches):
  Settings → API Tokens → Create new
  - Name: `wlv5-frontend-readonly`
  - Type: **Read-only**
  - Duration: Unlimited (with 90-day rotation reminder)
  - **Permissions:** include `weight-loss-v5.find`
  - Copy token

- **Draft-reading token** (for Vercel Preview deploys to see drafts):
  Settings → API Tokens → Create new
  - Name: `wlv5-frontend-draftread`
  - Type: **Custom** (Strapi v5 supports granular scopes)
  - Permissions: `weight-loss-v5.find` + `weight-loss-v5.findOne` with
    `populate=deep` allowed, AND draft-state read enabled
  - If Custom isn't available on your tier, use **Full Access** but
    keep this token in Vercel Preview scope only (never expose publicly)
  - Copy token

- **Full-access token** (for seed script, CI only):
  - Name: `wlv5-seed-fullaccess`
  - Type: **Full Access**
  - Duration: 30 days (rotate)
  - Copy token, store in CI secret only

### 3. Set Vercel env vars (~5 min)

In Vercel → `heros-health-frontend` → Settings → Environment Variables:

| Variable | Production scope | Preview scope | Development scope |
|---|---|---|---|
| `STRAPI_BASE_URL` | `https://honorable-action-cc81d924ff.strapiapp.com` | (same) | (same) |
| `STRAPI_API_TOKEN` | read-only token | **draft-reading token** | draft-reading token |
| `STRAPI_API_TOKEN_SEED` | full-access token (CI only) | (same) | (same) |
| `STRAPI_REVALIDATE_SECRET` | random 32-char | (same) | (same) |
| `STRAPI_PREVIEW_SECRET` | random 32-char | (same) | (same) |

**Key insight:** the Preview scope uses the **draft-reading** token. That
means Vercel Preview deployments (PRs + dev branch) can see drafts when
draftMode is enabled, while Production deployments can only see published
content. This is the "staging vs production" separation.

### 4. Seed the production Strapi (~3 min)

From this repo, with the full-access token loaded:

```powershell
# Set env vars temporarily
$env:STRAPI_BASE_URL = "https://honorable-action-cc81d924ff.strapiapp.com"
$env:STRAPI_API_TOKEN_SEED = "<full-access-token>"

# Dry run first
npx tsx scripts/seed-strapi-wlv5.ts --dry-run

# Looks good? Push for real:
npx tsx scripts/seed-strapi-wlv5.ts
```

This pushes the current TS-fixture content as the FIRST published version.
After this, editors can iterate in Strapi admin (Draft → Publish flow).

### 5. Configure Strapi webhook (~2 min)

In production Strapi admin → Settings → Webhooks → Create new:

- **Name:** `Next.js revalidate (wlv5)`
- **URL:** `https://heroshealth.com/api/revalidate?secret=<STRAPI_REVALIDATE_SECRET>`
- **Events:** `entry.publish`, `entry.unpublish`, `entry.update`

Save. Test by editing/publishing an entry → public site revalidates in <5s.

### 6. Configure Strapi preview button (~3 min)

In production Strapi admin → Settings → Preview (Strapi v5 feature):

- **Content Type:** Weight loss v5
- **Preview URL:**
  - **Draft:** `https://heros-health-frontend-git-dev-dev-a2a60cbb.vercel.app/api/preview?secret=<STRAPI_PREVIEW_SECRET>&path=/weight-loss-v5`
  - **Published:** `https://heroshealth.com/weight-loss-v5`

After this, editors will see a "Preview" button in the Strapi admin when
editing the weight-loss-v5 entry. Clicking it opens the Vercel Preview
URL with draftMode auto-enabled, showing the current draft state.

### 7. Open the page.tsx flip PR (~5 min)

Once steps 1–6 are done, open a small PR that switches `page.tsx` from
`import { wlv5Content }` to `await getWlv5Content()`:

```diff
- import { wlv5Content } from "@/content/weight-loss-v5";
+ import { getWlv5Content } from "@/lib/wlv5/fetch";

- const { hero, sameMolecules, ... } = wlv5Content;
+ // moves inside the async page component

- export const metadata = { ... }; // static metadata
+ export async function generateMetadata() {
+   const { seo } = await getWlv5Content();
+   return { title: seo.title, ... };
+ }

- export default function WLV5Page() {
+ export default async function WLV5Page() {
+   const { hero, sameMolecules, ... } = await getWlv5Content();
    return (...)
  }
```

Merge → dev preview reads from Strapi (drafts visible via the preview
URL); production reads from Strapi (published only).

## Editor day-1 workflow

After all the above:

1. Editor opens Strapi admin → Content Manager → Weight loss v5
2. Click "Edit", make changes (e.g., update Hero headline)
3. Click "Save" — saves as Draft
4. Click "Preview" — opens Vercel Preview URL with draft mode enabled
5. Reviews the draft on the actual frontend
6. Iterates: back to Strapi → edit → save → preview
7. Once happy: click "Publish"
8. Webhook fires → public heroshealth.com/weight-loss-v5 revalidates in <5s

## Limits of this approach

- **No multi-DB isolation** — a destructive edit (e.g., deleting a
  required component) affects production immediately if published. Draft
  mode protects against publishing, but the Draft itself is in the same
  DB as published content.
- **Schema changes still need careful rollout** — schema migrations
  affect both draft and published content. Use `STRAPI_INTEGRATION.md`
  §9 (schema migration playbook) when changing field types.
- **No separate URL for staging** — staging "lives" at the same Vercel
  Preview URLs as the rest of the dev workflow. No `staging.heroshealth.com`
  domain.

If these become real pain points, upgrade to Option A (Strapi Cloud Pro
with separate environments) per `STAGING_SETUP.md`.

## What this DOES give us

- **Editor staging** without infra spend
- **Standard Strapi workflow** — draft → preview → publish
- **Vercel scope separation** for tokens (preview-scope token reads drafts)
- **Single source of truth** — no schema drift between staging and prod
- **Fast feedback loop** — edit + preview cycle is seconds, not minutes
- **All future verticals (ED, hair, etc.) inherit the pattern** for free
