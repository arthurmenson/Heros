/**
 * Seed Strapi /api/weight-loss-v5 with the current TS fixtures.
 *
 * ⚠️  WARNING — This script sends null for every media field. If you've
 * already run `scripts/upload-strapi-wlv5-media.ts` and want to keep the
 * media references, do NOT run this script — run upload-strapi-wlv5-media
 * again instead. That script does both text + media in one pass.
 *
 * This script remains useful for: (a) initial Strapi seed before any media
 * is uploaded, (b) fast text-only iteration in staging when you don't care
 * about media.
 *
 * Run AFTER the Strapi schema (scripts/strapi-schemas/wlv5/) has been
 * deployed to the Strapi project repo and the singleType exists.
 *
 * Usage:
 *   npx tsx scripts/seed-strapi-wlv5.ts [--dry-run] [--env staging|production]
 *
 * Required env vars:
 *   STRAPI_BASE_URL          — e.g., https://honorable-action-cc81d924ff.strapiapp.com
 *   STRAPI_API_TOKEN         — full-access token (read-only token will 403 on PUT)
 *   OR
 *   STRAPI_STAGING_BASE_URL  — e.g., https://<staging>.strapiapp.com  (with --env staging)
 *   STRAPI_STAGING_API_TOKEN — full-access staging token
 *
 * The --env flag picks which set of vars to use. Defaults to production.
 * ALWAYS run with --env staging first to dry-run schema + content before
 * promoting to production.
 *
 * Per STRAPI_INTEGRATION.md §5 and STAGING_SETUP.md staging-first deploy.
 */

import { wlv5Content } from "../src/content/weight-loss-v5";

const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");
const envFlag = (() => {
  const i = args.indexOf("--env");
  if (i >= 0 && args[i + 1]) return args[i + 1];
  return "production";
})();

const isStaging = envFlag === "staging";

const STRAPI_BASE = (
  isStaging
    ? process.env.STRAPI_STAGING_BASE_URL ??
      "https://NO_STAGING_URL_CONFIGURED.strapiapp.com"
    : process.env.STRAPI_BASE_URL ??
      "https://honorable-action-cc81d924ff.strapiapp.com"
).replace(/\/+$/, ""); // strip trailing slashes — Strapi router rejects // in path with 405

const STRAPI_TOKEN = isStaging
  ? process.env.STRAPI_STAGING_API_TOKEN ?? process.env.STRAPI_API_TOKEN_SEED
  : process.env.STRAPI_API_TOKEN_SEED ?? process.env.STRAPI_API_TOKEN;

console.log(`Environment: ${envFlag.toUpperCase()}`);

function strip<T>(x: T): T {
  return JSON.parse(JSON.stringify(x)) as T;
}

/**
 * Convert the WLV5 TS fixture into a Strapi v5 single-type payload.
 * The `blocks` array is a dynamic zone — each entry needs a `__component`
 * discriminator matching the block UID in scripts/strapi-schemas/wlv5/.
 */
function buildPayload() {
  const c = wlv5Content;

  // Note: media fields (images, icons) are sent as Strapi media IDs or
  // null in the initial seed. Editors upload assets via Strapi admin
  // after seeding. For first deploy, leave media as null and editors
  // will upload from public/wlv5/ manually OR run a separate media-
  // upload script.

  const blocks = [
    {
      __component: "block.wlv5-hero",
      eyebrowPrice: c.hero.eyebrowPrice,
      eyebrowMeta: c.hero.eyebrowMeta,
      headline: c.hero.headline,
      subtext: c.hero.subtext,
      primaryCta: { text: c.hero.primaryCta.label, href: c.hero.primaryCta.href },
      secondaryCta: c.hero.secondaryCta
        ? { text: c.hero.secondaryCta.label, href: c.hero.secondaryCta.href }
        : null,
      ratingStars: c.hero.rating?.stars ?? null,
      ratingSummary: c.hero.rating?.summary ?? null,
      mobileHeadlineLeading: c.hero.mobile?.headline.leading ?? "",
      mobileHeadlineTrailing: c.hero.mobile?.headline.trailing ?? "",
      mobilePricePrefix: c.hero.mobile?.price.prefix ?? null,
      mobilePriceAmount: c.hero.mobile?.price.amount ?? null,
      mobilePriceSuffix: c.hero.mobile?.price.suffix ?? null,
      mobileBullets: (c.hero.mobile?.bullets ?? []).map((b) => ({
        label: b.label,
      })),
      trust: (c.hero.trust ?? []).map((t) => ({ label: t.label })),
    },
    {
      __component: "block.wlv5-trust-strip",
      items: c.trustStrip.items.map((i) => ({
        heading: i.heading,
        subhead: i.subhead,
      })),
    },
    {
      __component: "block.wlv5-pricing",
      eyebrow: c.pricing.eyebrow,
      heading: c.pricing.heading,
      comparisonHeading: c.pricing.comparison.heading,
      tiers: c.pricing.compounded.tiers.map((t) => ({
        tierId: t.id,
        label: t.label,
        badgeLabel: t.badgeLabel ?? null,
        introBadge: t.introBadge,
        price: t.price,
        priceSuffix: t.priceSuffix ?? null,
        per: t.per,
        note: t.note,
      })),
      compoundedBullets: c.pricing.compounded.bullets.map((b) => ({ label: b })),
      paymentLabel: c.pricing.payment.label,
      brandHerosLabel: c.pricing.brand.heros.label,
      brandHerosPrice: c.pricing.brand.heros.price,
      brandHerosPer: c.pricing.brand.heros.per,
      brandHerosFeatures: c.pricing.brand.heros.features.map((f) => ({ content: f })),
      brandOthersLabel: c.pricing.brand.others.label,
      brandOthersPrice: c.pricing.brand.others.price,
      brandOthersPriceStrikethrough:
        c.pricing.brand.others.priceStrikethrough ?? true,
      brandOthersPer: c.pricing.brand.others.per,
      brandOthersFeatures: c.pricing.brand.others.features.map((f) => ({
        content: f,
      })),
      cta: { text: c.pricing.cta.label, href: c.pricing.cta.href },
    },
    {
      __component: "block.wlv5-insurance-check",
      headline: c.insuranceCheck.headline,
      note: c.insuranceCheck.note,
      cta: {
        text: c.insuranceCheck.cta.label,
        href: c.insuranceCheck.cta.href,
      },
      disclaimer: c.insuranceCheck.disclaimer,
    },
    {
      __component: "block.wlv5-bmi",
      headline: c.bmiArc.headline,
      tagline: c.bmiArc.tagline,
      showArc: c.bmiArc.showArc ?? false,
    },
    {
      __component: "block.wlv5-same-molecules",
      headline: c.sameMolecules.headline,
      subtext:
        (c.sameMolecules as { subtext?: string }).subtext ?? null,
      cta: {
        text: c.sameMolecules.cta.label,
        href: c.sameMolecules.cta.href,
      },
    },
    {
      __component: "block.wlv5-why-glp1",
      headline: c.whyGlp1.headline,
      subhead: c.whyGlp1.subhead,
      mechanisms: c.whyGlp1.mechanisms.map((m) => ({ content: m.label })),
      disclaimer: c.whyGlp1.disclaimer,
    },
    {
      __component: "block.wlv5-made-here",
      headline: c.madeHere.headline,
      body: c.madeHere.body,
      networkLabel: c.madeHere.networkLabel,
      networkValue: c.madeHere.networkValue,
      credentials: (c.madeHere.credentials ?? []).map((cred) => ({
        label: cred.label,
      })),
      features: (c.madeHere.features ?? []).map((f) => ({ content: f })),
    },
    {
      __component: "block.wlv5-care-steps",
      eyebrow: c.careSteps.eyebrow,
      headingPrimary:
        typeof c.careSteps.heading === "string"
          ? c.careSteps.heading
          : c.careSteps.heading.primary,
      headingEmphasis:
        typeof c.careSteps.heading === "string"
          ? null
          : c.careSteps.heading.emphasis,
      subhead: c.careSteps.subhead,
      steps: c.careSteps.steps.map((s) => ({
        number: s.number,
        title: s.title,
        description: s.description,
      })),
    },
    {
      __component: "block.wlv5-medical-team",
      heading: c.medicalTeam.heading,
      subhead: c.medicalTeam.subhead,
      doctors: c.medicalTeam.doctors.map((d) => ({
        name: d.name,
        credentials: d.credentials,
        bio: d.bio,
      })),
    },
    {
      __component: "block.wlv5-customer-says",
      heading: c.customerSays.heading,
      cards: c.customerSays.cards.map((card) => ({
        initial: card.initial,
        initialBg: card.initialBg ?? null,
        name: card.name,
        meta: card.meta,
        rating: card.rating,
        quote: card.quote,
      })),
    },
    {
      __component: "block.wlv5-faq",
      heading: c.faq.heading,
      items: c.faq.items.map((i) => ({
        Question: i.question,
        Answer: i.answer,
      })),
    },
    {
      __component: "block.wlv5-footer",
      disclaimer: c.footer.disclaimer,
      contactEmail: c.footer.contactEmail,
      socialFacebook: c.footer.social.facebook ?? null,
      socialInstagram: c.footer.social.instagram ?? null,
      socialLinkedin: c.footer.social.linkedin ?? null,
      copyright: c.footer.copyright,
      displayWordmark: c.footer.displayWordmark ?? "heros.",
      supportLinks: c.footer.supportLinks.map((l) => ({
        text: l.label,
        href: l.href,
      })),
    },
    {
      __component: "block.wlv5-floating-cta",
      showAfterPx: c.floatingCta.showAfterPx,
      hideNearFooterPx: c.floatingCta.hideNearFooterPx,
      pricePrefix: c.floatingCta.pricePrefix,
      cta: {
        text: c.floatingCta.cta.label,
        href: c.floatingCta.cta.href,
      },
      dismissLabel: c.floatingCta.dismissLabel ?? null,
    },
    // ---- V6 text-only blocks (deferredRedesignItems lifted 2026-05-18) ----
    // Only the 2 v6 blocks that have NO required media fields go here.
    // The other 3 (mid-page-images, compliance-badges, footer-v6) have
    // `required: true` media — they would 400 with null media — so they
    // only ship via scripts/upload-strapi-wlv5-media.ts (which uploads
    // assets first, then references them by id).
    {
      __component: "block.wlv5-trust-marquee",
      headlineLine1: c.trustMarquee.headline.line1,
      headlineLine2: c.trustMarquee.headline.line2,
      logos: c.trustMarquee.logos.map((l) => ({
        label: l.label,
        font: (l as { font?: string }).font ?? "default",
        weight: (l as { weight?: string }).weight ?? "bold",
        sizePx: (l as { sizePx?: number }).sizePx ?? null,
        trackingPx: (l as { trackingPx?: number }).trackingPx ?? null,
      })),
    },
    {
      __component: "block.wlv5-loved-by-thousands",
      label: c.lovedByThousands.label,
    },
  ];

  // shared.seo (Strapi's stock SEO component) uses metaTitle/metaDescription/canonicalURL.
  // Truncate metaDescription to <=160 chars (Strapi enforces). og/twitter copies are
  // surfaced on the frontend via the wlv5Content TS object directly, not Strapi seo.
  const truncated160 = (s: string) =>
    s.length <= 160 ? s : s.slice(0, 157).replace(/\s+\S*$/, "") + "...";

  return strip({
    blocks,
    seo: {
      metaTitle: c.seo.title,
      metaDescription: truncated160(c.seo.description),
      canonicalURL: c.seo.canonicalUrl,
    },
  });
}

async function main() {
  if (!STRAPI_TOKEN) {
    console.error("FAIL: STRAPI_API_TOKEN not set");
    process.exit(1);
  }

  const payload = buildPayload();

  console.log(`Strapi base: ${STRAPI_BASE}`);
  console.log(`Blocks to seed: ${payload.blocks.length}`);
  console.log(`Dry run: ${DRY_RUN}`);

  if (DRY_RUN) {
    console.log("\n--- PAYLOAD ---");
    console.log(JSON.stringify(payload, null, 2));
    console.log("\nDry run complete. Re-run without --dry-run to push.");
    return;
  }

  const res = await fetch(`${STRAPI_BASE}/api/weight-loss-v5`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${STRAPI_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: payload }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error(`FAIL: Strapi PUT returned ${res.status}`);
    console.error(err);
    process.exit(1);
  }

  const json = await res.json();
  console.log("✓ Seeded /api/weight-loss-v5");
  console.log(`Document ID: ${json.data?.documentId ?? "(unknown)"}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
