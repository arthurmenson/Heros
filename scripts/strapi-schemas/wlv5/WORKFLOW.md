# Strapi field-name workflow — how to never re-introduce a 6-validation-error cascade

This doc captures the lessons from the night-long /weight-loss-v5 build
(2026-05-17/18). It's the answer to: **"What's the right way to fetch all
components of a Figma page into Strapi CMS without missing anything?"**

The short version: **stop hand-mapping field names in three different
files**. There are now four pieces that work together:

| File | Role |
|---|---|
| `scripts/strapi-schemas/wlv5/components/**/*.json` | Source of truth for schema. Mirrored to `Heros_Strapi_prod/src/components/`. |
| `src/lib/wlv5/strapi-shared.ts` | Single source of truth for field-name **inversions** and typed converters. |
| `scripts/validate-strapi-schemas.ts` | CLI sanity check — fails if `strapi-shared.ts` drifts from the schema JSON. Run in CI. |
| `src/content/weight-loss-v5.figma-manifest.json` | Per-section fingerprint + lastSync — drives drift detection. |

The mistake we kept making: **the seed script, upload-media script, and
adapter each had their own copy of the field-name inversions.** When
`shared.faq-item` changed from `question` to `Question`, only the place
you happened to be editing got fixed, and the others silently fell
through to the TS fallback. The page rendered fine but Strapi edits
didn't propagate.

## The full pipeline

```
[Figma file] ── designer edits
   │
   ├─→ get_design_context  (rendered text — never trust layer names!)
   │   get_metadata        (node tree + positions)
   │   /v1/images          (asset rendering for the exporter)
   │
   ▼
[scripts/strapi-schemas/wlv5/components/*.json]  ← schema source of truth
   │      │
   │      └→ mirror to Heros_Strapi_prod (PR cycle)
   │
   ▼
[src/lib/wlv5/strapi-shared.ts]  ← ONE place for field-name inversions
   │
   ├──→ scripts/seed-strapi-wlv5.ts          imports forward helpers
   ├──→ scripts/upload-strapi-wlv5-media.ts  imports forward helpers
   └──→ src/lib/wlv5/map-strapi-to-content.ts imports reverse helpers
```

## Adding a new section: the recipe

1. **Pull the section design from Figma** with `mcp__Figma__get_design_context`.
   Capture rendered text into the fixture (`src/content/weight-loss-v5.ts`)
   and add the section to the page's mount order in `page.tsx`.

2. **Write the Strapi schema JSON** in
   `scripts/strapi-schemas/wlv5/components/block/wlv5-<section>.json`.
   Field naming rules:
   - Match the fixture field names where possible
   - **EXCEPT** when the field is one of the shared components below —
     those have legacy naming that you cannot rename
   - Stick to one casing convention (`camelCase`), no underscores

3. **If you used a new shared component, add it to `STRAPI_FIELD_REFERENCE`**
   in `src/lib/wlv5/strapi-shared.ts` and write a forward + reverse
   converter alongside the existing `buttonLinkToStrapi` / `buttonLinkFromStrapi`
   pair.

4. **Update the v5 single-type dynamic zone** in
   `scripts/strapi-schemas/wlv5/api/weight-loss-v5/content-types/weight-loss-v5/schema.json`
   to include the new block in render order.

5. **Run the validator:**
   ```bash
   npx tsx scripts/validate-strapi-schemas.ts
   ```
   It will fail if:
   - `STRAPI_FIELD_REFERENCE` lists a field that doesn't exist on the
     schema JSON
   - A block JSON exists on disk but isn't in the dynamic-zone tuple

6. **Add the section to the seed + upload-media scripts**, importing the
   helpers from `strapi-shared.ts`. Do not hand-roll `text` vs `label`
   or `Question` vs `question` — call `buttonLinkToStrapi(c.cta)`,
   `faqItemToStrapi(item)`, etc.

7. **Add the section to the adapter** (`map-strapi-to-content.ts`), again
   using the reverse helpers from `strapi-shared.ts`.

8. **Ship the schema PR to `Heros_Strapi_prod`** (sets up admin), then
   the seed PR on `Heros_Main` (populates content).

## Why these 5 shared components have weird field names

| Component | Quirk | Why |
|---|---|---|
| `shared.button-link` | `text` not `label` | v4-era convention. Too invasive to rename. |
| `shared.text` | wraps in `content` | Generic single-string component used for "list items" in many places. |
| `shared.faq-item` | capital `Question`/`Answer` | v3-era leftover. Cosmetic for editors but functional in code. |
| `shared.seo` | `metaTitle` / `metaDescription` / `canonicalURL` | Strapi community plugin (`@strapi-community/plugin-seo`) defines these. Cannot rename. |
| Media | `{ id, url, alternativeText, width, height }` | Strapi v5 standard. Convert with `mediaFromStrapi()`. |

All 5 inversions are encapsulated in `strapi-shared.ts`. **You should
never have to think about them outside that file.**

## Drift detection (the long game)

The `figma-manifest.json` already tracks `lastSync` per section. To make
drift detection automatic, add a daily check:

```yaml
# .github/workflows/figma-drift-check.yml (TODO — not yet shipped)
on:
  schedule:
    - cron: "0 9 * * 1-5"
jobs:
  drift:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npx tsx scripts/check-figma-drift.ts
```

The check script (also not yet shipped) would:
1. Hit Figma `/v1/files/<key>?depth=1` to read `lastModified`
2. If newer than `manifest.lastSync`:
   - For each section, pull `get_design_context`
   - Hash rendered text + media SHAs, compare against `manifest.fingerprint`
   - Open a PR with the diff for any changed section

This is the next high-leverage piece to build. Without it, "the hero
image is old" stays a manual discovery (as it did this week).

## Common failure modes from this build

These all surfaced once and are now blocked by the validator + helpers:

1. **Trailing slash in STRAPI_BASE_URL** → `//api/foo` → 405 Method Not Allowed.
   Seed script now strips trailing slashes.

2. **`label` vs `text`** on shared.button-link → ValidationError.
   Helper handles it.

3. **Raw string instead of `{ content }`** for shared.text → ValidationError.
   Helper handles it.

4. **Lowercase `question`/`answer`** vs capital — silent drop.
   Helper handles it.

5. **SEO `title` vs `metaTitle`** — silent fall-through to fixture.
   Helper handles it.

6. **Media `src` vs Strapi `url`** — adapter returned undefined images.
   `mediaFromStrapi` handles it.

7. **Required media field with `null`** in seed-only mode → ValidationError.
   Seed script now skips blocks with required media; upload-media script
   handles them.

8. **Remote SVG through `next/image`** → SSR error, empty page.
   `dangerouslyAllowSVG: true` + CSP sandbox.

9. **New schema field but no `populate` middleware entry** → block saved
   to DB but filtered out of GET response. Always update
   `Heros_Strapi_prod/src/api/populate-components.ts` when adding a new
   block component.

10. **`as const` fixture narrows literal strings** → adapter can't
    assign dynamic Strapi values. Cast internal working object as `any`,
    cast back to `WLV5Content` on return.

If any of these surface again, treat it as a regression on this doc.
