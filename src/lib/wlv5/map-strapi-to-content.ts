/**
 * Adapter — Strapi v5 response → WLV5Content TS fixture shape.
 *
 * Strapi v5 returns blocks as a dynamic-zone array with a `__component`
 * discriminator on each entry. We walk the array, route each block to
 * its section in the WLV5Content object, and produce a shape identical
 * to what page.tsx already destructures.
 *
 * Behavior:
 * - Unknown __component values are ignored (forward-compat)
 * - Missing fields fall through to the TS fixture's value (overlay strategy)
 * - Returns null if the response is structurally broken so the caller can
 *   fall back to the full TS fixture
 *
 * Strapi → fixture field-name inversions handled here:
 * - `shared.button-link` uses `text` + `href` → fixture uses `label` + `href`
 * - `shared.text` uses `content` → fixture uses raw string or { label }
 * - `shared.faq-item` uses capital `Question`/`Answer` → fixture uses lowercase
 * - Media is returned as `{ id, url, alternativeText, width, height, ... }`
 *   → fixture uses `{ src, alt, width?, height? }`
 *
 * This is intentionally lenient — we'd rather render a page with mixed
 * Strapi+fallback content than 500 because one section is malformed.
 */

import {
  wlv5Content as fallback,
  type WLV5Content,
} from "@/content/weight-loss-v5";

// --- Strapi response shapes (loosely typed) ----------------------------------

type StrapiAny = Record<string, unknown> | null | undefined;

type StrapiMedia = {
  id?: number;
  url?: string;
  alternativeText?: string;
  width?: number;
  height?: number;
} | null | undefined;

type StrapiButtonLink = {
  text?: string;
  href?: string;
} | null | undefined;

type StrapiBlock = {
  __component?: string;
  [key: string]: unknown;
};

const STRAPI_BASE =
  process.env.STRAPI_BASE_URL?.replace(/\/+$/, "") ??
  "https://honorable-action-cc81d924ff.strapiapp.com";

// --- Field-shape helpers -----------------------------------------------------

/** Strapi media → fixture image object. Returns undefined if URL is missing. */
function media(
  m: StrapiMedia,
  fallbackAlt = "",
): { src: string; alt: string; width?: number; height?: number } | undefined {
  if (!m || !m.url) return undefined;
  return {
    src: m.url.startsWith("http") ? m.url : `${STRAPI_BASE}${m.url}`,
    alt: m.alternativeText ?? fallbackAlt,
    width: typeof m.width === "number" ? m.width : undefined,
    height: typeof m.height === "number" ? m.height : undefined,
  };
}

/** Strapi shared.button-link → fixture CTA. */
function cta(
  b: StrapiButtonLink,
): { label: string; href: string } | undefined {
  if (!b || typeof b.text !== "string" || typeof b.href !== "string") {
    return undefined;
  }
  return { label: b.text, href: b.href };
}

/** Pick the first scalar string from candidates, dropping undefined/empty. */
function str(...candidates: Array<unknown>): string | undefined {
  for (const c of candidates) {
    if (typeof c === "string" && c.length > 0) return c;
  }
  return undefined;
}

/** Pick the first defined value. */
function pick<T>(...candidates: Array<T | undefined>): T | undefined {
  for (const c of candidates) {
    if (c !== undefined && c !== null) return c;
  }
  return undefined;
}

/** Strapi shared.text → string (extracts `content` field). */
function textComponent(c: unknown): string | undefined {
  if (!c || typeof c !== "object") return undefined;
  const v = (c as { content?: unknown }).content;
  return typeof v === "string" ? v : undefined;
}

// --- Master adapter ----------------------------------------------------------

type Mutable<T> = { -readonly [K in keyof T]: T[K] };
function clone<T>(x: T): T {
  return JSON.parse(JSON.stringify(x)) as T;
}

export function mapStrapiToWlv5(data: StrapiAny): WLV5Content | null {
  if (!data || typeof data !== "object") return null;

  const blocks = (data as { blocks?: StrapiBlock[] }).blocks;
  if (!Array.isArray(blocks)) return null;

  // Start from the TS fallback (full shape, every section populated) — we
  // overlay per-section as we find matching Strapi blocks.
  //
  // The fixture is declared `as const`, which narrows every string to a
  // literal type and every array to a readonly tuple. That's correct for
  // the fixture itself but blocks us from overlaying dynamic Strapi values.
  // We type the internal working object as `any` to bypass those narrowings
  // and cast back to WLV5Content on return. Each per-block branch below
  // still does its own runtime field validation (string checks, optional
  // chaining, etc.) — the `any` only relaxes static typing.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const out: any = clone(fallback);

  for (const block of blocks) {
    if (!block || typeof block !== "object" || !block.__component) continue;

    switch (block.__component) {
      // ----------------------------------------------------------------------
      // Hero (block.wlv5-hero)
      // ----------------------------------------------------------------------
      case "block.wlv5-hero": {
        const hero = { ...(out.hero as object) } as Mutable<typeof out.hero>;
        hero.eyebrowPrice = str(block.eyebrowPrice, hero.eyebrowPrice)!;
        hero.eyebrowMeta = str(block.eyebrowMeta, hero.eyebrowMeta)!;
        hero.headline = str(block.headline, hero.headline)!;
        hero.subtext = str(block.subtext, hero.subtext)!;

        const primary = cta(block.primaryCta as StrapiButtonLink);
        if (primary) hero.primaryCta = primary;

        const secondary = cta(block.secondaryCta as StrapiButtonLink);
        if (secondary) hero.secondaryCta = secondary;

        const heroImg = media(block.image as StrapiMedia, hero.image?.alt);
        if (heroImg) hero.image = heroImg as typeof hero.image;

        if (
          typeof block.ratingStars === "number" ||
          typeof block.ratingSummary === "string"
        ) {
          hero.rating = {
            stars:
              typeof block.ratingStars === "number"
                ? block.ratingStars
                : hero.rating?.stars ?? 5,
            summary:
              typeof block.ratingSummary === "string"
                ? block.ratingSummary
                : hero.rating?.summary ?? "",
          };
        }

        if (Array.isArray(block.trust)) {
          hero.trust = (block.trust as Array<Record<string, unknown>>).map(
            (t, i) => {
              const ic = media(t.icon as StrapiMedia);
              return {
                icon: ic?.src ?? (hero.trust?.[i]?.icon as string) ?? "",
                label:
                  typeof t.label === "string"
                    ? t.label
                    : hero.trust?.[i]?.label ?? "",
              };
            },
          ) as typeof hero.trust;
        }

        // Mobile sub-shape
        if (hero.mobile) {
          const mobile = { ...hero.mobile } as Mutable<typeof hero.mobile>;
          mobile.headline = {
            leading: str(block.mobileHeadlineLeading, mobile.headline.leading)!,
            trailing: str(
              block.mobileHeadlineTrailing,
              mobile.headline.trailing,
            )!,
          };
          mobile.price = {
            prefix: str(block.mobilePricePrefix, mobile.price.prefix) ?? "",
            amount: str(block.mobilePriceAmount, mobile.price.amount) ?? "",
            suffix: str(block.mobilePriceSuffix, mobile.price.suffix) ?? "",
          };
          if (Array.isArray(block.mobileBullets)) {
            mobile.bullets = (
              block.mobileBullets as Array<Record<string, unknown>>
            ).map((b) => ({
              label: typeof b.label === "string" ? b.label : "",
            })) as typeof mobile.bullets;
          }
          const mobileImg = media(
            block.mobileImage as StrapiMedia,
            mobile.image?.alt,
          );
          if (mobileImg) mobile.image = mobileImg as typeof mobile.image;
          hero.mobile = mobile;
        }

        out.hero = hero;
        break;
      }

      // ----------------------------------------------------------------------
      // Trust strip (block.wlv5-trust-strip)
      // ----------------------------------------------------------------------
      case "block.wlv5-trust-strip": {
        if (Array.isArray(block.items)) {
          const items = (
            block.items as Array<Record<string, unknown>>
          ).map((it, i) => {
            const ic = media(it.icon as StrapiMedia);
            return {
              icon: pick(
                ic
                  ? {
                      src: ic.src,
                      alt: ic.alt,
                      width: ic.width ?? 33,
                      height: ic.height ?? 24,
                    }
                  : undefined,
                out.trustStrip.items[i]?.icon,
              ),
              heading:
                str(it.heading, out.trustStrip.items[i]?.heading) ?? "",
              subhead:
                str(it.subhead, out.trustStrip.items[i]?.subhead) ?? "",
            };
          });
          (out as { trustStrip: typeof out.trustStrip }).trustStrip = {
            items: items as typeof out.trustStrip.items,
          };
        }
        break;
      }

      // ----------------------------------------------------------------------
      // Pricing (block.wlv5-pricing)
      // ----------------------------------------------------------------------
      case "block.wlv5-pricing": {
        const p = clone(out.pricing) as Mutable<typeof out.pricing>;
        p.eyebrow = str(block.eyebrow, p.eyebrow)!;
        p.heading = str(block.heading, p.heading)!;
        if (typeof block.comparisonHeading === "string") {
          p.comparison = { heading: block.comparisonHeading };
        }
        if (Array.isArray(block.tiers)) {
          p.compounded.tiers = (
            block.tiers as Array<Record<string, unknown>>
          ).map((t) => ({
            id: typeof t.tierId === "string" ? t.tierId : "",
            label: typeof t.label === "string" ? t.label : "",
            badgeLabel: typeof t.badgeLabel === "string" ? t.badgeLabel : undefined,
            introBadge: typeof t.introBadge === "string" ? t.introBadge : "",
            price: typeof t.price === "string" ? t.price : "",
            priceSuffix:
              typeof t.priceSuffix === "string" ? t.priceSuffix : undefined,
            per: typeof t.per === "string" ? t.per : "",
            note: typeof t.note === "string" ? t.note : "",
          })) as typeof p.compounded.tiers;
        }
        if (Array.isArray(block.compoundedBullets)) {
          p.compounded.bullets = (
            block.compoundedBullets as Array<Record<string, unknown>>
          )
            .map((b) => (typeof b.label === "string" ? b.label : ""))
            .filter(Boolean) as typeof p.compounded.bullets;
        }
        if (typeof block.paymentLabel === "string") {
          p.payment.label = block.paymentLabel;
        }
        if (Array.isArray(block.paymentIcons)) {
          p.payment.icons = (block.paymentIcons as StrapiMedia[])
            .map((m) => media(m))
            .filter((x): x is { src: string; alt: string } => Boolean(x))
            .map((m) => ({ src: m.src, alt: m.alt })) as typeof p.payment.icons;
        }
        // Brand cards
        p.brand.heros.label = str(block.brandHerosLabel, p.brand.heros.label)!;
        p.brand.heros.price = str(block.brandHerosPrice, p.brand.heros.price)!;
        p.brand.heros.per = str(block.brandHerosPer, p.brand.heros.per)!;
        if (Array.isArray(block.brandHerosFeatures)) {
          p.brand.heros.features = (block.brandHerosFeatures as unknown[])
            .map(textComponent)
            .filter((s): s is string => Boolean(s)) as typeof p.brand.heros
            .features;
        }
        p.brand.others.label = str(block.brandOthersLabel, p.brand.others.label)!;
        p.brand.others.price = str(block.brandOthersPrice, p.brand.others.price)!;
        p.brand.others.per = str(block.brandOthersPer, p.brand.others.per)!;
        if (typeof block.brandOthersPriceStrikethrough === "boolean") {
          p.brand.others.priceStrikethrough = block.brandOthersPriceStrikethrough;
        }
        if (Array.isArray(block.brandOthersFeatures)) {
          p.brand.others.features = (block.brandOthersFeatures as unknown[])
            .map(textComponent)
            .filter((s): s is string => Boolean(s)) as typeof p.brand.others
            .features;
        }
        const c = cta(block.cta as StrapiButtonLink);
        if (c) p.cta = c;
        out.pricing = p;
        break;
      }

      // ----------------------------------------------------------------------
      // Insurance Check (block.wlv5-insurance-check)
      // ----------------------------------------------------------------------
      case "block.wlv5-insurance-check": {
        const ic = clone(out.insuranceCheck) as Mutable<
          typeof out.insuranceCheck
        >;
        const photo = media(block.photo as StrapiMedia, ic.photo?.alt);
        if (photo) ic.photo = photo as typeof ic.photo;
        ic.headline = str(block.headline, ic.headline)!;
        ic.note = str(block.note, ic.note)!;
        ic.disclaimer = str(block.disclaimer, ic.disclaimer)!;
        const c = cta(block.cta as StrapiButtonLink);
        if (c) ic.cta = c;
        out.insuranceCheck = ic;
        break;
      }

      // ----------------------------------------------------------------------
      // BMI (block.wlv5-bmi) → bmiArc (mobile variant)
      // ----------------------------------------------------------------------
      case "block.wlv5-bmi": {
        const b = clone(out.bmiArc) as Mutable<typeof out.bmiArc>;
        b.headline = str(block.headline, b.headline)!;
        b.tagline = str(block.tagline, b.tagline)!;
        if (typeof block.showArc === "boolean") b.showArc = block.showArc;
        out.bmiArc = b;
        break;
      }

      // ----------------------------------------------------------------------
      // Same Molecules (block.wlv5-same-molecules)
      // ----------------------------------------------------------------------
      case "block.wlv5-same-molecules": {
        const s = clone(out.sameMolecules) as Mutable<typeof out.sameMolecules>;
        s.headline = str(block.headline, s.headline)!;
        (s as { subtext?: string }).subtext =
          str(block.subtext, (s as { subtext?: string }).subtext) ?? undefined;
        // body — Figma 8213:574 paragraph below the CTA. Falls back to
        // fixture when Strapi entry doesn't have body populated.
        (s as { body?: string }).body =
          str(block.body, (s as { body?: string }).body) ?? undefined;
        const wordmark = media(
          block.wordmark as StrapiMedia,
          s.wordmark?.alt,
        );
        if (wordmark) s.wordmark = wordmark as typeof s.wordmark;
        const c = cta(block.cta as StrapiButtonLink);
        if (c) s.cta = c;
        out.sameMolecules = s;
        break;
      }

      // ----------------------------------------------------------------------
      // Why GLP-1 (block.wlv5-why-glp1)
      // ----------------------------------------------------------------------
      case "block.wlv5-why-glp1": {
        const w = clone(out.whyGlp1) as Mutable<typeof out.whyGlp1>;
        w.headline = str(block.headline, w.headline)!;
        w.subhead = str(block.subhead, w.subhead)!;
        w.disclaimer = str(block.disclaimer, w.disclaimer) ?? w.disclaimer;
        const ci = media(
          block.centerImage as StrapiMedia,
          w.centerImage?.alt,
        );
        if (ci) w.centerImage = ci as typeof w.centerImage;
        if (Array.isArray(block.mechanisms)) {
          w.mechanisms = (block.mechanisms as unknown[])
            .map((m) => {
              const t = textComponent(m);
              return t ? { label: t } : undefined;
            })
            .filter(
              (x): x is { label: string } => Boolean(x),
            ) as typeof w.mechanisms;
        }
        out.whyGlp1 = w;
        break;
      }

      // ----------------------------------------------------------------------
      // Made Here (block.wlv5-made-here)
      // ----------------------------------------------------------------------
      case "block.wlv5-made-here": {
        const m = clone(out.madeHere) as Mutable<typeof out.madeHere>;
        m.headline = str(block.headline, m.headline)!;
        m.body = str(block.body, m.body)!;
        m.networkLabel = str(block.networkLabel, m.networkLabel)!;
        m.networkValue = str(block.networkValue, m.networkValue)!;
        const mapImg = media(block.mapImage as StrapiMedia, m.mapImage?.alt);
        if (mapImg) m.mapImage = mapImg as typeof m.mapImage;
        const fci = media(
          block.featureCheckIcon as StrapiMedia,
          m.featureCheckIcon?.alt,
        );
        if (fci) m.featureCheckIcon = fci as typeof m.featureCheckIcon;
        if (Array.isArray(block.credentials)) {
          m.credentials = (
            block.credentials as Array<Record<string, unknown>>
          ).map((cred) => {
            const ic = media(cred.icon as StrapiMedia);
            return {
              icon: ic
                ? { src: ic.src, alt: ic.alt }
                : { src: "", alt: "" },
              label: typeof cred.label === "string" ? cred.label : "",
            };
          }) as typeof m.credentials;
        }
        if (Array.isArray(block.features)) {
          m.features = (block.features as unknown[])
            .map(textComponent)
            .filter((s): s is string => Boolean(s)) as typeof m.features;
        }
        out.madeHere = m;
        break;
      }

      // ----------------------------------------------------------------------
      // Care Steps (block.wlv5-care-steps)
      // ----------------------------------------------------------------------
      case "block.wlv5-care-steps": {
        const cs = clone(out.careSteps) as Mutable<typeof out.careSteps>;
        cs.eyebrow = str(block.eyebrow, cs.eyebrow)!;
        if (
          typeof block.headingPrimary === "string" ||
          typeof block.headingEmphasis === "string"
        ) {
          cs.heading = {
            primary:
              typeof block.headingPrimary === "string"
                ? block.headingPrimary
                : typeof cs.heading === "string"
                  ? cs.heading
                  : cs.heading.primary,
            emphasis:
              typeof block.headingEmphasis === "string"
                ? block.headingEmphasis
                : typeof cs.heading === "string"
                  ? ""
                  : cs.heading.emphasis,
          };
        }
        cs.subhead = str(block.subhead, cs.subhead)!;
        if (Array.isArray(block.steps)) {
          cs.steps = (block.steps as Array<Record<string, unknown>>).map(
            (s, i) => {
              const img = media(s.image as StrapiMedia, cs.steps[i]?.image?.alt);
              return {
                number: typeof s.number === "string" ? s.number : "",
                title: typeof s.title === "string" ? s.title : "",
                description:
                  typeof s.description === "string" ? s.description : "",
                image: img ?? cs.steps[i]?.image,
              };
            },
          ) as typeof cs.steps;
        }
        out.careSteps = cs;
        break;
      }

      // ----------------------------------------------------------------------
      // Medical Team (block.wlv5-medical-team)
      // ----------------------------------------------------------------------
      case "block.wlv5-medical-team": {
        const mt = clone(out.medicalTeam) as Mutable<typeof out.medicalTeam>;
        mt.heading = str(block.heading, mt.heading)!;
        mt.subhead = str(block.subhead, mt.subhead) ?? mt.subhead;
        if (Array.isArray(block.doctors)) {
          mt.doctors = (block.doctors as Array<Record<string, unknown>>).map(
            (d, i) => {
              const photo = media(d.photo as StrapiMedia, mt.doctors[i]?.image?.alt);
              return {
                name: typeof d.name === "string" ? d.name : "",
                credentials:
                  typeof d.credentials === "string" ? d.credentials : "",
                bio: typeof d.bio === "string" ? d.bio : "",
                image: photo ?? mt.doctors[i]?.image,
              };
            },
          ) as typeof mt.doctors;
        }
        out.medicalTeam = mt;
        break;
      }

      // ----------------------------------------------------------------------
      // Trust Badges (block.wlv5-trust-badges)
      // ----------------------------------------------------------------------
      case "block.wlv5-trust-badges": {
        if (Array.isArray(block.badges)) {
          const badges = (block.badges as StrapiMedia[])
            .map((m) => media(m))
            .filter((x): x is { src: string; alt: string } => Boolean(x))
            .map((m) => ({ src: m.src, alt: m.alt }));
          if (badges.length > 0) {
            out.trustBadges = { badges } as typeof out.trustBadges;
          }
        }
        break;
      }

      // ----------------------------------------------------------------------
      // Customer Says (block.wlv5-customer-says)
      // ----------------------------------------------------------------------
      case "block.wlv5-customer-says": {
        const cs = clone(out.customerSays) as Mutable<typeof out.customerSays>;
        cs.heading = str(block.heading, cs.heading)!;
        if (Array.isArray(block.cards)) {
          cs.cards = (block.cards as Array<Record<string, unknown>>).map(
            (card, i) => {
              const photo = media(card.photo as StrapiMedia);
              const fallbackCard = out.customerSays.cards[i] as
                | (typeof out.customerSays.cards)[number]
                | undefined;
              return {
                initial: typeof card.initial === "string" ? card.initial : "",
                initialBg:
                  typeof card.initialBg === "string"
                    ? card.initialBg
                    : undefined,
                photo: photo
                  ? {
                      src: photo.src,
                      alt: photo.alt,
                      width: photo.width,
                      height: photo.height,
                    }
                  : fallbackCard?.photo,
                name: typeof card.name === "string" ? card.name : "",
                meta: typeof card.meta === "string" ? card.meta : "",
                rating: typeof card.rating === "number" ? card.rating : 5,
                quote: typeof card.quote === "string" ? card.quote : "",
              };
            },
          ) as typeof cs.cards;
        }
        out.customerSays = cs;
        break;
      }

      // ----------------------------------------------------------------------
      // FAQ (block.wlv5-faq) — note Strapi uses Question/Answer (capital)
      // ----------------------------------------------------------------------
      case "block.wlv5-faq": {
        const f = clone(out.faq) as Mutable<typeof out.faq>;
        f.heading = str(block.heading, f.heading)!;
        if (Array.isArray(block.items)) {
          f.items = (block.items as Array<Record<string, unknown>>).map(
            (item) => ({
              question:
                typeof item.Question === "string"
                  ? item.Question
                  : typeof item.question === "string"
                    ? item.question
                    : "",
              answer:
                typeof item.Answer === "string"
                  ? item.Answer
                  : typeof item.answer === "string"
                    ? item.answer
                    : "",
            }),
          ) as typeof f.items;
        }
        out.faq = f;
        break;
      }

      // ----------------------------------------------------------------------
      // Footer (legacy block.wlv5-footer)
      // ----------------------------------------------------------------------
      case "block.wlv5-footer": {
        const f = clone(out.footer) as Mutable<typeof out.footer>;
        f.disclaimer = str(block.disclaimer, f.disclaimer)!;
        f.contactEmail = str(block.contactEmail, f.contactEmail) ?? f.contactEmail;
        f.copyright = str(block.copyright, f.copyright)!;
        if (typeof block.displayWordmark === "string") {
          f.displayWordmark = block.displayWordmark;
        }
        f.social = {
          facebook: str(block.socialFacebook, f.social?.facebook),
          instagram: str(block.socialInstagram, f.social?.instagram),
          linkedin: str(block.socialLinkedin, f.social?.linkedin),
        } as typeof f.social;
        if (Array.isArray(block.supportLinks)) {
          f.supportLinks = (
            block.supportLinks as StrapiButtonLink[]
          )
            .map(cta)
            .filter((x): x is { label: string; href: string } =>
              Boolean(x),
            ) as typeof f.supportLinks;
        }
        out.footer = f;
        break;
      }

      // ----------------------------------------------------------------------
      // Floating CTA (block.wlv5-floating-cta)
      // ----------------------------------------------------------------------
      case "block.wlv5-floating-cta": {
        const fc = clone(out.floatingCta) as Mutable<typeof out.floatingCta>;
        if (typeof block.showAfterPx === "number")
          fc.showAfterPx = block.showAfterPx;
        if (typeof block.hideNearFooterPx === "number")
          fc.hideNearFooterPx = block.hideNearFooterPx;
        fc.pricePrefix = str(block.pricePrefix, fc.pricePrefix)!;
        fc.dismissLabel = str(block.dismissLabel, fc.dismissLabel);
        const c = cta(block.cta as StrapiButtonLink);
        if (c) fc.cta = c;
        out.floatingCta = fc;
        break;
      }

      // ----------------------------------------------------------------------
      // V6: Trust Marquee (block.wlv5-trust-marquee)
      // ----------------------------------------------------------------------
      case "block.wlv5-trust-marquee": {
        const tm = clone(out.trustMarquee) as Mutable<typeof out.trustMarquee>;
        tm.headline = {
          line1: str(block.headlineLine1, tm.headline.line1)!,
          line2: str(block.headlineLine2, tm.headline.line2)!,
        };
        if (Array.isArray(block.logos)) {
          tm.logos = (block.logos as Array<Record<string, unknown>>).map(
            (l) => ({
              label: typeof l.label === "string" ? l.label : "",
              font: l.font === "serif" ? "serif" : "default",
              weight: l.weight === "medium" ? "medium" : "bold",
              sizePx: typeof l.sizePx === "number" ? l.sizePx : undefined,
              trackingPx:
                typeof l.trackingPx === "number" ? l.trackingPx : undefined,
            }),
          ) as typeof tm.logos;
        }
        out.trustMarquee = tm;
        break;
      }

      // ----------------------------------------------------------------------
      // V6: Loved by Thousands (block.wlv5-loved-by-thousands)
      // ----------------------------------------------------------------------
      case "block.wlv5-loved-by-thousands": {
        out.lovedByThousands = {
          label: str(block.label, out.lovedByThousands.label)!,
        } as typeof out.lovedByThousands;
        break;
      }

      // ----------------------------------------------------------------------
      // V6: Mid-Page Images (block.wlv5-mid-page-images)
      // ----------------------------------------------------------------------
      case "block.wlv5-mid-page-images": {
        const mpi = clone(out.midPageImages) as Mutable<typeof out.midPageImages>;
        const img1 = media(
          block.imageOne as StrapiMedia,
          typeof block.imageOneAlt === "string"
            ? block.imageOneAlt
            : mpi.imageOne.alt,
        );
        if (img1) {
          mpi.imageOne = {
            src: img1.src,
            alt: img1.alt,
            width: img1.width ?? mpi.imageOne.width,
            height: img1.height ?? mpi.imageOne.height,
          } as typeof mpi.imageOne;
        }
        const img2 = media(
          block.imageTwo as StrapiMedia,
          typeof block.imageTwoAlt === "string"
            ? block.imageTwoAlt
            : mpi.imageTwo.alt,
        );
        if (img2) {
          mpi.imageTwo = {
            src: img2.src,
            alt: img2.alt,
            width: img2.width ?? mpi.imageTwo.width,
            height: img2.height ?? mpi.imageTwo.height,
          } as typeof mpi.imageTwo;
        }
        // imageThree — Figma 8776:300 (image 38). Added v6 when the mid-page
        // section grew from 2 → 3 stacked photos. Strapi field may not exist
        // on legacy entries; the fixture default is used as fallback.
        const img3 = media(
          block.imageThree as StrapiMedia,
          typeof block.imageThreeAlt === "string"
            ? block.imageThreeAlt
            : mpi.imageThree.alt,
        );
        if (img3) {
          mpi.imageThree = {
            src: img3.src,
            alt: img3.alt,
            width: img3.width ?? mpi.imageThree.width,
            height: img3.height ?? mpi.imageThree.height,
          } as typeof mpi.imageThree;
        }
        out.midPageImages = mpi;
        break;
      }

      // ----------------------------------------------------------------------
      // V6: Compliance Badges (block.wlv5-compliance-badges)
      // ----------------------------------------------------------------------
      case "block.wlv5-compliance-badges": {
        const cb = clone(out.complianceBadges) as Mutable<
          typeof out.complianceBadges
        >;
        const bc = media(
          block.boardCertImage as StrapiMedia,
          typeof block.boardCertAlt === "string"
            ? block.boardCertAlt
            : cb.boardCert.alt,
        );
        if (bc) {
          cb.boardCert = {
            src: bc.src,
            alt: bc.alt,
          } as typeof cb.boardCert;
        }
        const hi = media(
          block.hipaaImage as StrapiMedia,
          typeof block.hipaaAlt === "string" ? block.hipaaAlt : cb.hipaa.alt,
        );
        if (hi) {
          cb.hipaa = { src: hi.src, alt: hi.alt } as typeof cb.hipaa;
        }
        out.complianceBadges = cb;
        break;
      }

      // ----------------------------------------------------------------------
      // V6: Footer V6 (block.wlv5-footer-v6)
      // ----------------------------------------------------------------------
      case "block.wlv5-footer-v6": {
        const fv = clone(out.footerV6) as Mutable<typeof out.footerV6>;
        const wordmark = media(
          block.wordmarkSvg as StrapiMedia,
          typeof block.wordmarkAlt === "string"
            ? block.wordmarkAlt
            : fv.wordmarkSvg.alt,
        );
        if (wordmark) {
          fv.wordmarkSvg = {
            src: wordmark.src,
            alt: wordmark.alt,
          } as typeof fv.wordmarkSvg;
        }
        const centerImg = media(
          block.centerImage as StrapiMedia,
          fv.centerImage.alt,
        );
        if (centerImg) {
          fv.centerImage = {
            src: centerImg.src,
            alt: centerImg.alt,
          } as typeof fv.centerImage;
        }
        const bottomImg = media(
          block.bottomImage as StrapiMedia,
          fv.bottomImage?.alt ?? "",
        );
        if (bottomImg) {
          fv.bottomImage = {
            src: bottomImg.src,
            alt: bottomImg.alt,
          } as typeof fv.bottomImage;
        }
        fv.disclaimer = str(block.disclaimer, fv.disclaimer)!;
        if (Array.isArray(block.navLinks)) {
          fv.navLinks = (block.navLinks as StrapiButtonLink[])
            .map(cta)
            .filter((x): x is { label: string; href: string } =>
              Boolean(x),
            ) as typeof fv.navLinks;
        }
        fv.contacts = {
          heading: str(block.contactsHeading, fv.contacts.heading)!,
          email: str(block.contactsEmail, fv.contacts.email)!,
        };
        fv.copyright = str(block.copyright, fv.copyright)!;
        out.footerV6 = fv;
        break;
      }

      // ----------------------------------------------------------------------
      // Unknown block — ignore for forward-compat
      // ----------------------------------------------------------------------
      default:
        break;
    }
  }

  // ----------------------------------------------------------------------
  // SEO — Strapi's stock shared.seo uses metaTitle / metaDescription /
  // canonicalURL. Our TS fixture uses title/description/canonicalUrl. Map
  // the canonical fields; og/twitter/site fields stay on the fallback
  // since they're not in shared.seo (they'd live in shared.open-graph).
  // ----------------------------------------------------------------------
  const seo = (data as { seo?: Record<string, unknown> }).seo;
  if (seo && typeof seo === "object") {
    const seoOut = { ...out.seo } as unknown as {
      title: string;
      description: string;
      canonicalUrl: string;
      ogDescription: string;
      twitterDescription: string;
      defaultOgImage: string;
      siteName: string;
      twitterHandle: string;
    };
    if (typeof seo.metaTitle === "string") seoOut.title = seo.metaTitle;
    if (typeof seo.metaDescription === "string")
      seoOut.description = seo.metaDescription;
    if (typeof seo.canonicalURL === "string")
      seoOut.canonicalUrl = seo.canonicalURL;
    out.seo = seoOut;
  }

  // Static cast back to the strict fixture type — runtime shape is validated
  // by the per-block branches above.
  return out as WLV5Content;
}
