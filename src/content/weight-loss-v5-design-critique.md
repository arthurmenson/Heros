# Design Critique — /weight-loss-v5 (GLP-1 Weight Loss)

**Generated:** Phase -1 dry-run, 2026-05-17
**Skill version:** figma-to-live (Design Systems Architect mode)
**Figma source:** `QgKSko54U1jzY84FtQlczC`, mobile frame `8200:271`, desktop frame `8585:163`
**Vertical / compliance pack:** GLP-1 / `glp1.md`

---

## 0. Pre-build workspace audit (FIGMA_WORKSPACE.md)

| Check | Status | Notes |
|---|---|---|
| 6-page canonical structure (`01_Design_System` → `06_Archive`) | ❌ FAIL | File uses legacy pages: "Page 1", "WL LP1", "Weight loss web page + LP", "WL Final", "WL Capture", "Imports page", "Page 3", "Page 5", "Page 6" |
| Target frame in `03_Landing_Pages` / `04_Mobile` | ⚠️ N/A | Lives in legacy "WL Final" page |
| Design system tokens defined as Figma Variables | ❓ UNVERIFIED | `get_variable_defs` not run on this file yet |
| Component instances all link to `02_Components` | ⚠️ LIKELY FAIL | Many inline-built CTAs visible in section context (Hero/Pricing/Insurance Check/Same Molecules all use bespoke pill buttons that aren't shared via a Component) |
| Frame layer names are semantic | ⚠️ MIXED | Many semantic names ("Compounded GLP-1s pricing", "Pricing toggle tabs"), but some legacy `Frame 1410086574`, `Group 1707480555`, etc. |
| Mobile + desktop frames both exist | ✅ | `8200:271` mobile + `8585:163` desktop |

**Verdict:** Workspace fails the canonical structure but is workable. Recommend a future Figma cleanup pass (separate task — file `figma-workspace-refactor.md`). Current build proceeds with workspace-warning logged in the launch attestation.

---

## 1. First impression (2-second test)

**What draws the eye first (mobile):** The two-color "Weight Loss / That Actually Works" headline + "$149 / Month" gradient price. ✅ This is correct — the value prop and price are the lead.

**What's the emotional read:** Confident, clean, premium. The tan/coral accent + Plus Jakarta Sans display + restrained color delivers the editorial telehealth feel codified in `DESIGN_PRINCIPLES.md`. ✅

**What's the trust signal:** The trust strip ("Compounded in the USA" + "FDA-Registered Facilities") sits immediately below the hero photo. ✅ Strong placement — trust is established before the user gets to pricing.

**Purpose is immediately clear:** Yes — "GLP-1 weight loss, $149 first month, doctor-prescribed." A new visitor knows in 2 seconds what this is and what it costs.

**First-impression grade: 9/10**

---

## 2. CRO scorecard (per section)

| Section | Hierarchy | Trust | Friction | Mobile | Notes |
|---|---|---|---|---|---|
| Hero | 9/10 | 7/10 | 8/10 | 9/10 | Strong headline + price. Missing primary CTA above the fold — user has to scroll past the photo before seeing "Start Assessment". |
| Trust Strip | 8/10 | 9/10 | 10/10 | 8/10 | Good. Subhead font is 8px — borderline illegible on small phones. |
| Pricing intro card | 9/10 | 8/10 | 7/10 | 8/10 | "INTRO OFFER $149 first month" with "Then $199/mo · Cancel anytime" is exemplary pricing transparency. Toggle (Monthly / 3-Month) is good but at 290px wide may feel cramped at smallest mobile widths (320px iPhone SE). |
| Buy now, Pay later | 7/10 | 8/10 | 9/10 | 8/10 | Klarna + Afterpay reduce purchase friction. Tiny typography (14px Plus Jakarta Sans) is fine. |
| Pricing comparison | 8/10 | 7/10 | 7/10 | 7/10 | "Why pay $1,000+?" is a strong hook. Side-by-side Heros vs Others works. Risk: "Others $1,000" without sourcing the comparison violates FTC substantiation requirement (see glp1.md). |
| Gradient CTA "Check Eligibility — 60 sec" | 10/10 | 8/10 | 9/10 | 9/10 | Signature gradient CTA. Time promise ("60 sec") is excellent friction reduction. |
| Insurance Check | 8/10 | 7/10 | 7/10 | 7/10 | Customer photo on top is large (covers most of viewport). Heading "Check your insurance - free" is misleading — they pay $149 first month regardless of insurance. Better: "Check eligibility - no insurance needed". |
| BMI banner + arc | 7/10 | 6/10 | 8/10 | 7/10 | "BMI 27+?" qualifier is clear but the arc visualization is decorative — doesn't help the user actually determine if they qualify. Consider replacing arc with a BMI calculator widget. |
| Same Molecules | 9/10 | 9/10 | 8/10 | 9/10 | Beautiful cream callout, strong copy ("The same molecules behind today's leading GLP-1s"). Slight concern: "today's leading GLP-1s" implies brand equivalence — glp1.md flags this risk. Add "compounded" qualifier ("the same molecules used in today's leading GLP-1s") to reduce brand-equivalence misclaim risk. |
| Why GLP-1 | 8/10 | 8/10 | 7/10 | 7/10 | Educational. The vial + 4 mechanism labels diagram is unique and on-brand. Risk: labels make 4 mechanism claims ("Reduces food cravings", "Helps you feel full longer", "Improves blood sugar response", "Helps control appetite") that need peer-reviewed substantiation per glp1.md. |
| Made Here / Trusted Here | 9/10 | 10/10 | 9/10 | 8/10 | Excellent trust block. US map + 503A LICENSED + FDA-REGISTERED + USP <797> credentials + 4 feature checks. This is the conversion-anchor trust signal. |
| Care Steps | 8/10 | 8/10 | 8/10 | 8/10 | 3-step process clearly communicated. Step images are aspirational (lifestyle shots, not literal app screens) — consider replacing step 1 ("Complete your assessment") image with an actual screen of the intake flow. |
| Medical Team | 9/10 | 10/10 | 9/10 | 9/10 | Named clinician (Dr. Amber Patel) + credentials + 2 medical school logos. Best-in-class telehealth credibility. |
| Trust Badges | 7/10 | 7/10 | 10/10 | 7/10 | HIPAA / FDA / Board-Cert / SSL / 100% Satisfaction. Badges at 70% opacity are subtle — could be intentional (restraint) but borderline tiny on mobile (22px height). |
| Customer Says | 7/10 | 6/10 | 8/10 | 7/10 | 4 testimonials across verticals (weight loss / hair / ED / diabetes). **Critical issue:** all 4 customers are named "Rebecca F." with the same stock photo. Reads as fake. Replace with 4 distinct attributed testimonials. |
| FAQ | 9/10 | 9/10 | 10/10 | 9/10 | Clean accordion. DM Serif Display 20px headings + Rethink Sans 12px answers. Strong content. |
| Footer | 8/10 | 8/10 | 9/10 | 8/10 | Dark brown card with Support + Contacts columns + social + big "heros." wordmark. Missing the compounded-drug FDA disclaimer that glp1.md mandates — currently sits ABOVE the footer block but should be IN the footer or near pricing. |

**Average CRO score: 8.2/10** — strong page overall, with 4 specific issues to flag.

---

## 3. Recommended improvements (severity-ranked)

### 🔴 Critical (must fix before launch)

1. **"Rebecca F. ×4" testimonials read as fake.** Same name + same stock photo across 4 verticals destroys trust. **Action:** Replace with 4 distinct attributed testimonials. If real customers aren't available yet, drop the Customer Says section entirely until they are (better no testimonials than fake-looking ones).

2. **"$1,000+" Others comparison needs substantiation.** FTC requires "competent and reliable scientific evidence" backing any comparative price claim. **Action:** Either (a) source the $1,000 figure to a specific brand-name GLP-1 retail price with a date, OR (b) replace with a less specific comparison framing.

3. **Compounded-drug FDA disclaimer placement.** glp1.md mandates the disclaimer appears "in footer + near pricing." It currently sits in a disclaimer block above the footer but not adjacent to the pricing card. **Action:** Add the disclaimer text adjacent to the INTRO OFFER pricing card AND keep it in the footer.

4. **4 mechanism claims need substantiation citations.** "Reduces food cravings", "Helps you feel full longer", "Improves blood sugar response", "Helps control appetite" each require a peer-reviewed citation in the claims-risk report. **Action:** Generate the claims-risk artifact before Phase 8 attestation.

### 🟡 Moderate (should fix, easy)

5. **Insurance Check heading misleading.** "Check your insurance - free" implies insurance involvement, but Heros is cash-pay. **Action:** Rename to "Check your eligibility — no insurance needed" or similar.

6. **Hero CTA below the fold.** First viewport shows headline + price + bullets + photo, but the "Start GLP-1 Assessment" black pill is below the hero photo. **Action:** Either move CTA up to live alongside the price OR rely on the sticky FloatingCTA at the bottom (currently in place — confirm it covers this gap).

7. **Trust strip subhead at 8px is borderline illegible.** "By state-licensed pharmacies" and "Registered & Inspected" at 8px Plus Jakarta Sans Medium is below `DESIGN_PRINCIPLES.md` 14px body minimum. **Action:** Bump to 10px minimum OR remove subheads (use single-line headings only).

8. **"Same molecules" brand-equivalence risk.** "The same molecules behind today's leading GLP-1s" could be read as claiming brand equivalence (which compounded is not). **Action:** Add "compounded versions of" qualifier or revise to "Same active ingredient as Wegovy, Mounjaro, and Zepbound."

### 🟢 Minor (polish, defer ok)

9. **BMI arc is decorative — could be functional.** Replace with an actual interactive BMI calculator (3 inputs: height, weight, sex → outputs eligibility verdict). Higher CRO impact, same vertical space.

10. **Care Steps step 1 image is aspirational, not literal.** Replace with an actual screen of the intake flow to set accurate expectations.

11. **Trust Badges at 70% opacity + 22px on mobile feel ghosted.** Consider 80–85% opacity or larger size — current settings hide them.

12. **Pricing toggle at 290px max-width** may feel cramped on 320px iPhone SE. **Action:** Test on smallest device; if cramped, allow toggle to be 100% of rail width on smallest screens.

13. **Footer "© 2025" date** is stale (it's 2026). **Action:** Update to "© 2026" or make it dynamic.

---

## 4. Design system findings

### Tokens used / detected

- **Colors:** ink #0a0a0a, body #32231d, muted #494949, border-soft, ebony #101828, brand coral #ff6b4a, cream #ffdca7, dark brown #453737, green #1a804d/#29a659
- **Type families:** Plus Jakarta Sans (body display), Rethink Sans (body), Fraunces (display, with SOFT/WONK/opsz axes), Recoleta (italic emphasis), DM Serif Display (FAQ), DM Sans (footer copyright), Inter (referenced but mapped to body fallback)
- **Radius scale:** 12 / 16 / 24 / 32 / 720 (pill) — mostly consistent
- **Shadow scale:** mostly `0 4px 24px rgba(0,0,0,0.07)` + `0 1px 4px rgba(0,0,0,0.04)` for cards; subtle and restrained ✅

### Drift detected vs `DESIGN_PRINCIPLES.md`

| Type | Drift | Where |
|---|---|---|
| Color count | 6 accents/surfaces in some viewports (coral, cream, dark brown, green, dark text, muted) | Pricing comparison + Same Molecules + Footer area |
| Typography families | **6 type families** — exceeds the "max 2 type families per page" rule | Whole page |
| Radius | Mostly clean (12/16/24/32/720); occasional one-off (1.25px border on Heros card) | Pricing comparison |
| Touch targets | Trust Badges at 22px height may be below 44px minimum | Trust Badges row |
| Body min size | 8px subheads in Trust Strip violates 14px minimum | Trust Strip |

**Most impactful drift to fix:** 6 type families is way over the 2-family limit. Heros should consolidate to **1 display face + 1 body face** (e.g., Fraunces/Recoleta display + Rethink Sans body). Plus Jakarta Sans, DM Serif Display, DM Sans, Inter should be removed/aliased to existing families.

### Reusable patterns identified

| Pattern | Currently inline? | Should be primitive? |
|---|---|---|
| Black pill CTA (Insurance Check, Hero, Same Molecules use it) | Yes — duplicated in 3 places | **Yes** — `<Button variant="primary-dark">` |
| Gradient rainbow CTA (Pricing) | Inline | **Yes** — `<Button variant="gradient-rainbow">` |
| Cream callout pill (Why GLP-1 caption) | Inline | Yes — `<Pill variant="cream">` |
| Trust pill ("INTRO OFFER", "SAVE $102") | Inline (2 places) | Yes — `<Pill variant="accent">` |
| Card surface (Pricing, BMI arc, Why GLP-1, Made Here, FAQ items) | All inline w/ slightly different border + shadow | Partial — common `<Card>` primitive would unify |
| Eyebrow tag ("HOW IT WORKS", "STEP 01") | Inline (2 places) | Yes — `<Eyebrow>` |
| Check-circle icon row (Made Here features, Hero bullets) | Inline (3+ places) | Yes — `<FeatureList>` |

**11 sections, ~7 patterns to extract into `src/components/primitives/`.** This is significant component-architecture debt and a strong argument for the v6 build (or a refactor PR after v5 ships).

---

## 5. Component decision matrix

| Section | Static code (page.tsx layout) | Reusable primitive | CMS-driven content (Strapi) |
|---|---|---|---|
| Page shell | ✅ | — | — |
| Hero | layout grid | `<Button>`, `<Heading>`, `<Pill>`, `<FeatureList>` | headline, price, bullets, image, CTA URL |
| Trust Strip | layout grid | `<TrustItem>` | items (icon + heading + subhead) |
| Pricing | layout grid + state (toggle) | `<Button gradient>`, `<Card>`, `<Pill>`, `<FeatureList>` | tiers, payment partners, comparison cards, CTA |
| Insurance Check | layout | `<Button>`, `<Heading>` | photo, headline, subhead, CTA, disclaimer |
| BMI Banner + arc | layout | `<Card>` | headline, tagline, arc SVG |
| Same Molecules | layout | `<Button>`, `<Card>` | headline, wordmark, CTA |
| Why GLP-1 | layout | `<Card>`, `<MechanismLabel>`, `<Pill>` | headline, subhead, 4 mechanisms, disclaimer |
| Made Here | layout | `<Card>`, `<CredentialItem>`, `<FeatureList>` | headline, body, map, credentials, features |
| Care Steps | layout | `<Pill>`, `<StepCard>`, `<Heading>` | eyebrow, heading, subhead, 3 steps |
| Medical Team | layout | `<Card grey>`, `<Heading>` | heading, subhead, doctor data, schools |
| Trust Badges | layout | `<Badge>` | badges array |
| Customer Says | layout (horizontal scroll) | `<TestimonialCard>` | heading, cards |
| FAQ | layout + state (accordion) | `<FaqItem>` | heading, items |
| Footer | layout | `<FooterColumn>`, `<SocialLink>` | columns, contact email, social URLs, copyright, logo |
| FloatingCTA | layout + state (scroll detection) | `<Button>` | pricePrefix, CTA label/href |

**11 primitives to extract:** `Button`, `Heading`, `Pill`, `FeatureList`, `Card`, `TrustItem`, `CredentialItem`, `StepCard`, `Badge`, `TestimonialCard`, `FaqItem`, `FooterColumn`.

---

## 6. Simplification opportunities

- **2 CTA patterns suffice across the whole page.** Currently we have 3+ (black pill, gradient rainbow, dark pill inside cream card). The cream-card CTA can be the same dark pill primitive with the cream-card backdrop providing the visual differentiation.
- **Trust Badges row + LegitScript/Made-USA badges in Footer** are partial duplicates of trust info already shown in the Made Here credentials block. Consider consolidating to a single trust block.
- **2 BMI sections** if you count the desktop BMI banner + the mobile BMI arc — but they're mounted via mobile-only/desktop-only so only one shows at a time. Confirm they're not BOTH visible at any breakpoint.

---

## 7. Mobile optimizations needed

- **Hero photo dominates first viewport** — user has to scroll to see CTA. Sticky FloatingCTA mitigates but could move primary CTA into the headline block on smaller screens.
- **Pricing comparison cards wrap text** on smallest devices — the "Heros / $165 / month" + "Others / $1,000 / month" 2-column layout cramps at <360px. Consider stacking to 1-column on <360px.
- **Why GLP-1 mechanism labels at corners overlap the vial image** on smallest devices. Acceptable but worth testing.
- **Customer Says horizontal scroll** is good on touch but needs visible scroll-snap indicator dots so users know there's more to swipe.
- **Trust Strip subheads at 8px** are below mobile reading minimum.

---

## 8. What I recommend changing before building

If this were a fresh build (it isn't — we're auditing after the fact):

1. Replace fake testimonials with real ones (or drop section)
2. Source the $1,000 Others comparison or revise framing
3. Move FDA compounded disclaimer to be near pricing
4. Consolidate to 2 type families (Recoleta display + Rethink Sans body)
5. Extract 11 primitives to `src/components/primitives/`
6. Rename "Check your insurance" → "Check eligibility — no insurance needed"

## 9. What I recommend keeping as-is

- Color palette (cream + coral + dark brown is restrained and on-brand)
- Pricing intro card layout (INTRO OFFER + $149 first month + Then $199/mo · Cancel anytime is pricing-transparency gold)
- Made Here / Trusted Here trust block — exceptional
- Medical Team with named clinician + school logos
- Gradient rainbow CTA on "Check Eligibility — 60 sec" (signature)
- Same Molecules cream callout — beautiful editorial moment
- Footer dark brown surface + big wordmark anchor

---

## 10. Decision required before Phase 0

Please choose for each 🔴 Critical and 🟡 Moderate finding:

| # | Item | Apply now / Defer / Skip |
|---|---|---|
| 1 | Replace fake testimonials | ⚠️ |
| 2 | Source $1,000+ comparison | ⚠️ |
| 3 | Move FDA disclaimer near pricing | ⚠️ |
| 4 | Generate claims-risk substantiation | ⚠️ |
| 5 | Rename Insurance Check heading | ⚠️ |
| 6 | Move hero CTA above photo | ⚠️ |
| 7 | Trust strip subhead size | ⚠️ |
| 8 | Same Molecules brand-equivalence qualifier | ⚠️ |

Mark each as `apply` / `defer` / `skip`, then I proceed to Phase 0 with the approved delta locked in.

---

**Phase -1 dry-run complete.** This document demonstrates the new skill workflow producing a structured CRO/design/compliance audit before any code is written. In a real build, you'd review this, approve the items to apply, and the rest of the phases would carry the approved delta into the build.
