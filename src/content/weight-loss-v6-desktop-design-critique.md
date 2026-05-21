# /weight-loss-v6 Desktop — Design Critique & Build Plan

**Figma source:** file `QgKSko54U1jzY84FtQlczC`, frame `8974:1813` — "Desktop · WL Home + LP Final" (1440×10872).
**Companion mobile frame:** `8974:883` (already shipped, do not touch).
**Compliance pack:** `glp1`
**Mode:** `responsive-add` — adds desktop responsive variants alongside the existing mobile layouts without modifying mobile behavior.

> **Source-of-truth note:** Figma MCP `get_design_context` and `get_screenshot` calls timed out for this frame (frame is 10,872px tall, exceeds MCP render budget). This critique is derived from `get_metadata` XML structure (node names + positions + sizes), the existing mobile v6 implementation, and the screenshot the user shared in chat. Where Figma re-render is required, it is flagged below. Per CLAUDE.md HARD RULE, **no medication / product / regulated-entity name is quoted in this critique that is not present in the existing mobile fixture (`src/content/weight-loss-v5.ts`) or in the get_metadata text node names** — those are the verified source-of-truth corpora.

## Section inventory — desktop frame top-level children

Listed in Figma y-order with the existing mobile component they extend.

| # | Desktop section (name + node ID) | y / height | Maps to mobile component | Status |
|---|---|---|---|---|
| 1 | Logo bar `8974:1814` | 0 / 91 | — (mobile is no-header) | **NET-NEW component** |
| 2 | Hero `8974:1816` | 91 / 816 | `Hero.tsx` (already has lg:) | EXTEND |
| 3 | g3 trust marquee `8974:1835` | 907 / 287 | `TrustMarquee.tsx` | EXTEND |
| 4 | BMI eligibility banner `8974:1932` | 1194 / 98 | `BMI.tsx` | EXTEND |
| 5 | Image-25 trust badges `8974:1937` | 1292 / 150 | `ComplianceBadges.tsx` / `TrustStrip.tsx` | EXTEND |
| 6 | Science of GLP-1 Care – Native `8974:1958` | 1442 / 1086 | `SameMolecules.tsx` | EXTEND |
| 7 | Lose weight `8974:2041` | 2528 / 792 | `Pricing.tsx` | EXTEND |
| 8 | A Calmer Path – Native `8974:2074` | 3320 / 179 | `CheckEligibilityCTA.tsx` | EXTEND |
| 9 | Why GLP-1 `8974:2095` | 3499 / 812 | `WhyGLP1.tsx` | EXTEND |
| 10 | Made here `8974:2150` | 4311 / 766 | `MadeHere.tsx` | EXTEND |
| 11 | Your care made simple `8974:2186` | 5077 / 914 | `CareSteps.tsx` | EXTEND |
| 12 | Customer stories `8974:2244` | 5991 / 743 | `CustomerSays.tsx` | EXTEND |
| 13 | Medical team `8974:2292` | 6734 / 1019 | `MedicalTeam.tsx` + `PhysiciansHeading.tsx` | EXTEND |
| 14 | FAQ `8974:2315` | 7753 / 1941 | `FAQ.tsx` | EXTEND |
| 15 | Final CTA `8974:2374` | 9694 / 435 | — (no mobile equivalent) | **NET-NEW component** |
| 16 | Footer `8974:2383` | 10129 / 743 | `FooterV6.tsx` | EXTEND |

## Layout system — derived from metadata

- **Canvas:** 1440px desktop frame, content area 1248px (96px gutter both sides).
- **Hero:** copy column `x=96 w=642`, image column `x=818 w=526 h=640` — 2-up layout with ~50px gap.
- **Logo bar:** full-bleed 1440×91, single centered "heros." text node at `x=674 y=28 w=92 h=35` (so centered on 720 axis, 35px tall body color text — not the decorative `opacity-0.1` SVG used in the footer).
- **Sections 3–6 (trust band):** all full-bleed 1440 wide.
- **Section heights:** mostly 700–1100px ranges, with FAQ tallest at 1941px.

## Component decision matrix

| Section | Strategy | Why |
|---|---|---|
| LogoBar | New `<LogoBar />` with `hidden lg:block` | Mobile spec says no header. Wrapping in `lg:block` keeps mobile untouched. |
| Hero | Already has `md:grid-cols-2` + `lg:` text sizes. Adjust internal padding for 1440 canvas. | Existing component is responsive-ready. |
| Sections 3–14 | Each section already has `md:`/`lg:` classes baked in (see Hero, BMI, CareSteps, MadeHere). The keystone change is **the page-wrapper max-width unlock** — `lg:max-w-[1080px]` caps everything at 1080 even on 1440 viewports. Releasing it to `lg:max-w-[1248px]` (or `xl:max-w-[1440px]`) activates the existing lg styles at full canvas. | 80/20 win. Most components are ready; the wrapper is the blocker. |
| FinalCTA | New `<FinalCTA />` with `hidden lg:block` | Mobile spec doesn't include a closing CTA band. |
| FooterV6 | Already has `md:`/`lg:` paths. Verify on 1248 canvas. | Existing component is responsive-ready. |

## Recommended improvements (severity-ranked)

### 🔴 Critical (foundation — this PR)
1. **Unlock `<main>` max-width at lg+** in `src/app/weight-loss-v6/page.tsx`. Change `lg:max-w-[1080px]` → `lg:max-w-[1248px] xl:max-w-[1248px]`. This single change activates every existing `lg:` class in 14 of 16 sections. Mobile/tablet unaffected.
2. **Add LogoBar component** — 1440×91 bar with centered "heros." text. Visible only at lg+ (`hidden lg:block`).
3. **Add FinalCTA component** — closing CTA band between FAQ and Footer. Visible only at lg+.

### 🟡 Moderate (incremental PR #2)
4. **Verify Hero on 1248 canvas** — gap and image width may need tuning vs. Figma's 642 / 526 split.
5. **Verify TrustMarquee, BMI, SameMolecules, Pricing** desktop layouts render correctly at 1248 width.
6. **Verify FAQ + Medical Team carousel** at 1248 — these are the tallest sections.

### 🟢 Minor (incremental PR #3)
7. Tune Footer 1248-canvas layout (currently scales to fill; Figma desktop may have different proportions).
8. Tune CheckEligibilityCTA / "A Calmer Path" band for desktop spec.

## Mobile-preservation guarantee

The user explicitly said: *"do not touch the the mobile version."* This means:

- All changes are guarded by `lg:` breakpoints or `hidden lg:block` visibility.
- The existing mobile fixture (`weight-loss-v5.ts`) is read-only for this work — no Strapi schema changes for the foundation PR.
- The `<main>` wrapper change only widens `lg:max-w-[1080px]` → `lg:max-w-[1248px]` — mobile (`max-w-[430px]`) and tablet (`md:max-w-[768px]`) are untouched.
- LogoBar is `hidden lg:block` — mobile renders zero header.
- FinalCTA is `hidden lg:block` — mobile renders no closing band.

## Compliance pack pre-flight (`glp1`)

This PR does not modify any copy, headline, disclaimer, or claim. It only adds layout containers (LogoBar = "heros." wordmark, FinalCTA = renders existing CTA copy from fixture). **No new fixture fields, no new fixture strings, no new claims surface.** Compliance review for this PR is a layout-only diff verification.

For follow-up PRs that touch content (Hero copy, Pricing tier labels, Why GLP-1 mechanism text), the standard Phase 3 + 5 compliance lint applies per the figma-to-live SKILL.md.

## Codex review approach

This is a foundation PR with 3 new components + 1 wrapper change. Per the standing "Codex review is part of our DNA" rule, the Codex two-pass review runs **post-build, pre-merge**:

- Pass A (independent): Codex reads (a) the metadata extract from this critique, (b) the new component files, (c) the page.tsx diff. Verdict: does the implementation match the metadata spec?
- Pass B (contrast): Codex reads its own Pass A + the Phase -1 critique. Verdict: any blind spots?

Evidence directory: `.context/codex-evidence/weight-loss-v6-desktop/`.

## Build plan for this PR (Foundation PR)

1. ✅ Critique written (this file).
2. Create `LogoBar.tsx` (new component, `hidden lg:block`).
3. Create `FinalCTA.tsx` (new component, `hidden lg:block`).
4. Modify `page.tsx`:
   - Replace `lg:max-w-[1080px]` with `lg:max-w-[1248px]`.
   - Insert `<LogoBar />` above `<Hero>`.
   - Insert `<FinalCTA />` between `<FAQ>` and `<FooterV6>`.
   - Keep the `@media (max-width: 767px) { chat-widget { display: none } }` rule (mobile-only).
5. Run `bun run build` — must pass.
6. Run Codex two-pass review.
7. Commit + push to `feat/wlv6-desktop-foundation`.
8. Open PR to `dev` with preview deploy URL.
9. **HARD STOP** — production merge requires explicit user authorization in chat (per `vercel-deployment-manager.md` rule).

## Out of scope for this PR (queued for PR #2+)

Sections 3–14 (TrustMarquee, BMI, ComplianceBadges, SameMolecules, Pricing, CheckEligibilityCTA, WhyGLP1, MadeHere, CareSteps, CustomerSays, MedicalTeam, FAQ) — verify-and-tune individually after the wrapper unlock surfaces their existing `lg:` classes. Each is its own focused PR with Codex review.
