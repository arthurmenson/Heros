/**
 * Upload local /public/wlv5/* assets to Strapi Media Library, then patch the
 * weight-loss-v5 single type so every component media field points at the
 * uploaded asset's numeric ID.
 *
 * Run AFTER scripts/seed-strapi-wlv5.ts has populated text content. Idempotent:
 * re-running re-uploads (Strapi assigns new IDs) and re-points fields. Designers
 * can swap an asset via Strapi admin Media Library afterwards without re-running
 * this script.
 *
 * Usage:
 *   STRAPI_API_TOKEN_SEED=<full-access> npx tsx scripts/upload-strapi-wlv5-media.ts
 *   STRAPI_API_TOKEN_SEED=<full-access> npx tsx scripts/upload-strapi-wlv5-media.ts --dry-run
 *
 * Required env vars (same as seed-strapi-wlv5.ts):
 *   STRAPI_BASE_URL         — defaults to production Strapi
 *   STRAPI_API_TOKEN_SEED   — full-access token; needs upload + content perms
 *
 * Why this exists: scripts/seed-strapi-wlv5.ts sends `null` for every media
 * field on first run because media must be uploaded separately in Strapi
 * (each asset gets a numeric ID, then referenced by ID). This script does
 * the upload + reference in one pass.
 */

import fs from "node:fs";
import path from "node:path";
import { wlv5Content } from "../src/content/weight-loss-v5";

const DRY_RUN = process.argv.includes("--dry-run");

const STRAPI_BASE = (
  process.env.STRAPI_BASE_URL ??
  "https://honorable-action-cc81d924ff.strapiapp.com"
).replace(/\/+$/, "");

const STRAPI_TOKEN =
  process.env.STRAPI_API_TOKEN_SEED ?? process.env.STRAPI_API_TOKEN;

const PUBLIC_DIR = path.resolve(process.cwd(), "public/wlv5");

// ---------------------------------------------------------------------------
// 1. Resolve a /wlv5/foo.png reference to an absolute disk path. We accept
//    both "/wlv5/foo.png" and bare "foo.png" forms for robustness.
// ---------------------------------------------------------------------------
function resolvePublicPath(ref: string): string {
  const base = ref.replace(/^\/?wlv5\//, "");
  return path.join(PUBLIC_DIR, base);
}

// ---------------------------------------------------------------------------
// 2. Upload one file to Strapi /api/upload. Returns the numeric media ID.
// ---------------------------------------------------------------------------
async function uploadOne(filePath: string): Promise<number> {
  const fileName = path.basename(filePath);
  const ext = path.extname(fileName).toLowerCase();
  const mimeType =
    ext === ".png" ? "image/png" :
    ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" :
    ext === ".svg" ? "image/svg+xml" :
    ext === ".webp" ? "image/webp" :
    ext === ".gif" ? "image/gif" :
    "application/octet-stream";

  const buf = await fs.promises.readFile(filePath);
  const blob = new Blob([buf], { type: mimeType });

  const form = new FormData();
  form.append("files", blob, fileName);

  const res = await fetch(`${STRAPI_BASE}/api/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${STRAPI_TOKEN}` },
    body: form,
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(
      `Upload ${fileName} failed: ${res.status} ${body.slice(0, 200)}`,
    );
  }

  const json = (await res.json()) as Array<{ id: number; name: string }>;
  if (!Array.isArray(json) || !json[0]?.id) {
    throw new Error(
      `Upload ${fileName} returned unexpected shape: ${JSON.stringify(json).slice(0, 200)}`,
    );
  }
  return json[0].id;
}

// ---------------------------------------------------------------------------
// 3. Master upload-and-cache helper. Uploads each unique reference exactly
//    once per run, returns a /wlv5/* → mediaId map.
// ---------------------------------------------------------------------------
async function uploadAll(refs: string[]): Promise<Record<string, number>> {
  const unique = Array.from(new Set(refs));
  const map: Record<string, number> = {};

  for (const ref of unique) {
    const filePath = resolvePublicPath(ref);
    if (!fs.existsSync(filePath)) {
      console.warn(`  ⚠️  skip (not found): ${ref}`);
      continue;
    }
    if (DRY_RUN) {
      console.log(`  [dry] would upload ${ref}`);
      map[ref] = -1; // placeholder
      continue;
    }
    const id = await uploadOne(filePath);
    console.log(`  ✓ uploaded ${ref} → media id ${id}`);
    map[ref] = id;
  }

  return map;
}

// ---------------------------------------------------------------------------
// 4. Build the per-block payload with media IDs filled in. Field shapes mirror
//    scripts/seed-strapi-wlv5.ts; new bits are the media references picked
//    from the idMap.
//
// Strapi v5 media reference shape inside components:
//   single media:   <field>: <id>
//   multiple media: <field>: [<id>, <id>, ...]
// ---------------------------------------------------------------------------
function buildPayload(idMap: Record<string, number>) {
  const c = wlv5Content;
  const id = (ref: string | undefined | null): number | null =>
    ref && idMap[ref] !== undefined ? idMap[ref] : null;

  // Icons in the fixture come in two shapes: a bare string path, or an
  // { src, alt, ... } object. Normalize to the path.
  const iconSrc = (
    icon: string | { src?: string } | undefined | null,
  ): string | undefined =>
    typeof icon === "string" ? icon : icon?.src;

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
      image: id(c.hero.image?.src),
      mobileHeadlineLeading: c.hero.mobile?.headline.leading ?? "",
      mobileHeadlineTrailing: c.hero.mobile?.headline.trailing ?? "",
      mobilePricePrefix: c.hero.mobile?.price.prefix ?? null,
      mobilePriceAmount: c.hero.mobile?.price.amount ?? null,
      mobilePriceSuffix: c.hero.mobile?.price.suffix ?? null,
      mobileBullets: (c.hero.mobile?.bullets ?? []).map((b) => ({
        label: b.label,
        icon: id((b as { icon?: { src?: string } }).icon?.src),
      })),
      mobileImage: id(c.hero.mobile?.image?.src),
      trust: (c.hero.trust ?? []).map((t) => ({
        label: t.label,
        icon: id(
          iconSrc((t as { icon?: string | { src?: string } }).icon),
        ),
      })),
    },
    {
      __component: "block.wlv5-trust-strip",
      items: c.trustStrip.items.map((i) => ({
        heading: i.heading,
        subhead: i.subhead,
        icon: id(i.icon?.src),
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
      compoundedBullets: c.pricing.compounded.bullets.map((b) => ({
        label: b,
      })),
      paymentLabel: c.pricing.payment.label,
      paymentIcons: (c.pricing.payment.icons ?? [])
        .map((p) => id(p.src))
        .filter((x): x is number => x !== null),
      brandHerosLabel: c.pricing.brand.heros.label,
      brandHerosPrice: c.pricing.brand.heros.price,
      brandHerosPer: c.pricing.brand.heros.per,
      brandHerosFeatures: c.pricing.brand.heros.features.map((f) => ({
        content: f,
      })),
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
      photo: id(c.insuranceCheck.photo?.src),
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
      // body — Figma 8213:574 paragraph below the CTA. Added to schema
      // alongside the v6 fidelity pass. Optional in Strapi for back-compat.
      body: (c.sameMolecules as { body?: string }).body ?? null,
      wordmark: id(c.sameMolecules.wordmark?.src),
      cta: {
        text: c.sameMolecules.cta.label,
        href: c.sameMolecules.cta.href,
      },
    },
    {
      __component: "block.wlv5-why-glp1",
      headline: c.whyGlp1.headline,
      subhead: c.whyGlp1.subhead,
      centerImage: id(
        (c.whyGlp1 as { centerImage?: { src?: string } }).centerImage?.src,
      ),
      mechanisms: c.whyGlp1.mechanisms.map((m) => ({ content: m.label })),
      disclaimer: c.whyGlp1.disclaimer,
    },
    {
      __component: "block.wlv5-made-here",
      headline: c.madeHere.headline,
      body: c.madeHere.body,
      networkLabel: c.madeHere.networkLabel,
      networkValue: c.madeHere.networkValue,
      mapImage: id(c.madeHere.mapImage?.src),
      featureCheckIcon: id(c.madeHere.featureCheckIcon?.src),
      credentials: (c.madeHere.credentials ?? []).map((cred) => ({
        label: cred.label,
        icon: id(cred.icon?.src),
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
      // Step images live exclusively in the Strapi Media Library now —
      // the local PNGs were removed once Strapi became source of truth.
      // If id() returns null (file missing locally), OMIT the image field
      // entirely so the PUT doesn't clear the existing Strapi reference.
      steps: c.careSteps.steps.map((s) => {
        const imageId = id(s.image?.src);
        return {
          number: s.number,
          title: s.title,
          description: s.description,
          ...(imageId !== null ? { image: imageId } : {}),
        };
      }),
    },
    {
      __component: "block.wlv5-medical-team",
      heading: c.medicalTeam.heading,
      subhead: c.medicalTeam.subhead,
      doctors: c.medicalTeam.doctors.map((d) => ({
        name: d.name,
        credentials: d.credentials,
        bio: d.bio,
        photo: id(d.image?.src),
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
        photo: id((card as { photo?: { src?: string } }).photo?.src),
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
      legitScriptBadge: id(c.footer.badges?.legitScript?.src),
      madeInUsaBadge: id(c.footer.badges?.madeInUsa?.src),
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
    // ---- V6 sections (deferredRedesignItems lifted 2026-05-18) ----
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
    (() => {
      // Same script-safety pattern as careSteps (PR #28). The local PNG
      // files were removed once Strapi became source of truth; if id()
      // returns null (file missing), OMIT the field so the PUT preserves
      // Strapi's existing reference rather than clearing it.
      const id1 = id(c.midPageImages.imageOne.src);
      const id2 = id(c.midPageImages.imageTwo.src);
      const id3 = id(c.midPageImages.imageThree.src);
      return {
        __component: "block.wlv5-mid-page-images",
        ...(id1 !== null ? { imageOne: id1 } : {}),
        imageOneAlt: c.midPageImages.imageOne.alt,
        ...(id2 !== null ? { imageTwo: id2 } : {}),
        imageTwoAlt: c.midPageImages.imageTwo.alt,
        // imageThree — Figma 8776:300 (image 38). Added v6 when the
        // mid-page section grew from 2 -> 3 photos. The wlv5-mid-page-images
        // component schema must include imageThree + imageThreeAlt fields.
        ...(id3 !== null ? { imageThree: id3 } : {}),
        imageThreeAlt: c.midPageImages.imageThree.alt,
      };
    })(),
    {
      __component: "block.wlv5-compliance-badges",
      boardCertImage: id(c.complianceBadges.boardCert.src),
      boardCertAlt: c.complianceBadges.boardCert.alt,
      hipaaImage: id(c.complianceBadges.hipaa.src),
      hipaaAlt: c.complianceBadges.hipaa.alt,
    },
    {
      __component: "block.wlv5-footer-v6",
      wordmarkSvg: id(c.footerV6.wordmarkSvg.src),
      wordmarkAlt: c.footerV6.wordmarkSvg.alt,
      centerImage: id(c.footerV6.centerImage.src),
      bottomImage: id(c.footerV6.bottomImage?.src),
      disclaimer: c.footerV6.disclaimer,
      navLinks: c.footerV6.navLinks.map((l) => ({
        text: l.label,
        href: l.href,
      })),
      contactsHeading: c.footerV6.contacts.heading,
      contactsEmail: c.footerV6.contacts.email,
      copyright: c.footerV6.copyright,
    },
  ];

  // SEO unchanged from seed script — we don't touch it here.
  const truncated160 = (s: string) =>
    s.length <= 160 ? s : s.slice(0, 157).replace(/\s+\S*$/, "") + "...";

  return {
    blocks,
    seo: {
      metaTitle: c.seo.title,
      metaDescription: truncated160(c.seo.description),
      canonicalURL: c.seo.canonicalUrl,
    },
  };
}

// ---------------------------------------------------------------------------
// 5. Collect every /wlv5/* path the payload would reference. Mirrors the
//    accessors in buildPayload so we only upload what we use.
// ---------------------------------------------------------------------------
function collectMediaRefs(): string[] {
  const c = wlv5Content;
  const refs: string[] = [];
  const push = (s: string | undefined | null) => {
    if (typeof s === "string" && s.startsWith("/wlv5/")) refs.push(s);
  };

  // Hero
  push(c.hero.image?.src);
  push(c.hero.mobile?.image?.src);
  (c.hero.trust ?? []).forEach((t) => {
    const ic = (t as { icon?: string | { src?: string } }).icon;
    push(typeof ic === "string" ? ic : ic?.src);
  });
  (c.hero.mobile?.bullets ?? []).forEach((b) => {
    const ic = (b as { icon?: string | { src?: string } }).icon;
    push(typeof ic === "string" ? ic : ic?.src);
  });

  // Trust strip
  c.trustStrip.items.forEach((i) => push(i.icon?.src));

  // Pricing
  (c.pricing.payment.icons ?? []).forEach((p) => push(p.src));

  // Insurance check
  push(c.insuranceCheck.photo?.src);

  // Same molecules
  push(c.sameMolecules.wordmark?.src);

  // Why GLP-1
  push((c.whyGlp1 as { centerImage?: { src?: string } }).centerImage?.src);

  // Made here
  push(c.madeHere.mapImage?.src);
  push(c.madeHere.featureCheckIcon?.src);
  (c.madeHere.credentials ?? []).forEach((cred) => push(cred.icon?.src));

  // Care steps
  c.careSteps.steps.forEach((s) => push(s.image?.src));

  // Medical team
  c.medicalTeam.doctors.forEach((d) => push(d.image?.src));

  // Customer says
  c.customerSays.cards.forEach((card) =>
    push((card as { photo?: { src?: string } }).photo?.src),
  );

  // Footer
  push(c.footer.badges?.legitScript?.src);
  push(c.footer.badges?.madeInUsa?.src);

  // ---- V6 sections ----
  // Mid-page images — three stacked photos (image 39 / 37 / 38)
  push(c.midPageImages.imageOne.src);
  push(c.midPageImages.imageTwo.src);
  push(c.midPageImages.imageThree.src);

  // Compliance badges (reuse the same files that the existing TrustBadges
  // section uploads; idMap dedupes via Set)
  push(c.complianceBadges.boardCert.src);
  push(c.complianceBadges.hipaa.src);

  // V6 footer assets
  push(c.footerV6.wordmarkSvg.src);
  push(c.footerV6.centerImage.src);
  if (c.footerV6.bottomImage) push(c.footerV6.bottomImage.src);

  return refs;
}

// ---------------------------------------------------------------------------
// 6. Main
// ---------------------------------------------------------------------------
async function main() {
  if (!STRAPI_TOKEN) {
    console.error(
      "FAIL: set STRAPI_API_TOKEN_SEED (full-access token) or STRAPI_API_TOKEN",
    );
    process.exit(1);
  }

  console.log(`Strapi base: ${STRAPI_BASE}`);
  console.log(`Public dir:  ${PUBLIC_DIR}`);
  console.log(`Dry run:     ${DRY_RUN}`);
  console.log("");

  const refs = collectMediaRefs();
  console.log(`Found ${refs.length} media references (${new Set(refs).size} unique). Uploading...`);
  console.log("");

  const idMap = await uploadAll(refs);
  console.log("");
  console.log(`Upload phase complete. ${Object.keys(idMap).length} files mapped.`);
  console.log("");

  if (DRY_RUN) {
    console.log("Dry run — skipping the entry PUT.");
    return;
  }

  const payload = buildPayload(idMap);

  console.log("Patching /api/weight-loss-v5 with media IDs...");
  const res = await fetch(`${STRAPI_BASE}/api/weight-loss-v5`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${STRAPI_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: payload }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`FAIL: Strapi PUT returned ${res.status}`);
    console.error(body);
    process.exit(1);
  }

  const json = (await res.json()) as { data?: { documentId?: string } };
  console.log("");
  console.log("✓ Media uploaded + entry updated.");
  console.log(`Document ID: ${json.data?.documentId ?? "(unknown)"}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
