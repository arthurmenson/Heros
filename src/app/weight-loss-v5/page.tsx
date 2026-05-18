import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fraunces } from "next/font/google";
import styles from "./styles.module.scss";
import WLV5Hero from "@/components/system/WLV5Hero";
import WLV5SameMolecules from "@/components/system/WLV5SameMolecules";
import WLV5BMIBanner from "@/components/system/WLV5BMIBanner";
import WLV5InsuranceCheck from "@/components/system/WLV5InsuranceCheck";
import WLV5WhyGLP1 from "@/components/system/WLV5WhyGLP1";
import WLV5MadeHere from "@/components/system/WLV5MadeHere";
import WLV5Footer from "@/components/system/WLV5Footer";
import WLV5FAQ from "@/components/system/WLV5FAQ";
import WLV5MedicalTeam from "@/components/system/WLV5MedicalTeam";
import WLV5TrustBadges from "@/components/system/WLV5TrustBadges";
import WLV5Testimonial from "@/components/system/WLV5Testimonial";
import WLV5CareSteps from "@/components/system/WLV5CareSteps";
import WLV5Pricing from "@/components/system/WLV5Pricing";
import WLV5Evidence from "@/components/system/WLV5Evidence";
import WLV5FloatingCTA from "@/components/system/WLV5FloatingCTA";
import WLV5TrustStrip from "@/components/system/WLV5TrustStrip";
import WLV5CustomerSays from "@/components/system/WLV5CustomerSays";
// V6 sections (mobile-only) — Figma deferredRedesignItems lifted 2026-05-18
import WLV5TrustMarquee from "@/components/system/WLV5TrustMarquee";
import WLV5LovedByThousands from "@/components/system/WLV5LovedByThousands";
import WLV5MidPageImages from "@/components/system/WLV5MidPageImages";
import WLV5ComplianceBadges from "@/components/system/WLV5ComplianceBadges";
import WLV5FooterV6 from "@/components/system/WLV5FooterV6";
// WLV5MobileSnapshot retained on disk for fallback only; not mounted while
// the section-by-section HTML mobile rebuild is in progress.
import { getWlv5Content } from "@/lib/wlv5/fetch";

// Display face scoped to this page. Already loaded globally in layout.tsx; this
// import binds the variable className locally so we can attach it to the page
// wrapper without depending on layout load order.
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-wlv5-display",
  weight: "variable",
  axes: ["SOFT", "WONK", "opsz"],
});

// ---------------------------------------------------------------------------
// Metadata — fetched from Strapi at build time (with TS fallback when Strapi
// is unreachable). Uses generateMetadata so SEO can come from Strapi alongside
// the body content. The adapter merges Strapi over the TS fixture, so og/
// twitter fields not modeled in Strapi's stock shared.seo continue to come
// from the fixture.
// ---------------------------------------------------------------------------
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWlv5Content();
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: seo.canonicalUrl },
    // Mobile renders as a Figma snapshot image (Option A); Google's
    // mobile-first indexer would see no body copy and weaken domain
    // authority for our weight-loss / GLP-1 keywords. Keep this page
    // off the index until mobile HTML lands, then flip both to true.
    // Paid traffic is unaffected — noindex only blocks organic crawlers.
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      title: seo.title,
      description: seo.ogDescription,
      url: seo.canonicalUrl,
      siteName: seo.siteName,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.twitterDescription,
      creator: seo.twitterHandle,
      site: seo.twitterHandle,
    },
  };
}

// ---------------------------------------------------------------------------
// Page-local chrome — header + footer-placeholder. Will move into their own
// component files once the full footer design lands in Phase 4.
// ---------------------------------------------------------------------------
function WLV5Header() {
  return (
    <header className={styles.wlv5__header}>
      <div className={styles["wlv5__header-inner"]}>
        <Link
          href="/"
          className={styles["wlv5__header-logo-link"]}
          aria-label="Heros home"
        >
          <Image
            src="/wlv5/logo.png"
            alt="Heros"
            width={84}
            height={28}
            priority
            className={styles["wlv5__header-logo"]}
          />
        </Link>
      </div>
    </header>
  );
}

function WLV5FooterPlaceholder() {
  return (
    <footer className={styles.wlv5__footer_placeholder}>
      <div className={styles["wlv5__footer_placeholder-inner"]}>
        <Image
          src="/wlv5/logo-light.png"
          alt="Heros"
          width={84}
          height={28}
          className={styles["wlv5__footer_placeholder-logo"]}
        />
        <p className={styles["wlv5__footer_placeholder-disclaimer"]}>
          Compounded medications are not FDA-approved. The FDA does not verify
          the safety, effectiveness, or quality of compounded medications.
          Compounded drugs are prepared by state-licensed pharmacies for
          individual patients pursuant to a valid prescription. Individual
          results may vary.
        </p>
        <p className={styles["wlv5__footer_placeholder-copyright"]}>
          © 2026 Heros. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Page — thin renderer. Content is fetched from Strapi at request time via
// `getWlv5Content`, with a graceful TS-fixture fallback. ISR keeps the page
// static-fast; the webhook at /api/revalidate busts the cache on publish.
// ---------------------------------------------------------------------------
export default async function WLV5Page() {
  const {
    hero,
    sameMolecules,
    bmiBanner,
    bmiArc,
    insuranceCheck,
    whyGlp1,
    madeHere,
    medicalTeam,
    trustBadges,
    testimonial,
    careSteps,
    pricing,
    evidence,
    faq,
    footer,
    floatingCta,
    trustStrip,
    customerSays,
    // V6 sections (mobile-only)
    trustMarquee,
    lovedByThousands,
    midPageImages,
    complianceBadges,
    footerV6,
  } = await getWlv5Content();

  return (
    <div className={`${styles.wlv5} ${fraunces.variable}`}>
      {/* MOBILE HTML REBUILD IN PROGRESS — section-by-section pixel-perfect
          rebuild against Figma 8200:271. The snapshot import is retained
          but not mounted; remove the file in a later commit once all
          sections are verified.

          Current state: HTML mobile is live again. Each section's mobile
          breakpoint is being tuned against Figma via Dev Mode MCP. */}
      <WLV5Header />
      <main className={styles.wlv5__main}>
        <div className={styles.wlv5__rail}>
          <WLV5Hero {...hero} />
        </div>

        {/* V6 Trust Marquee — mobile-only press-mention scroller per
            Figma 8729:214 (WLV5-V6-TRUST-MARQUEE). Sits between hero
            and the existing trust strip. Surfaced 2026-05-18. */}
        <WLV5TrustMarquee {...trustMarquee} />

        {/* Trust strip — mobile-only, full-bleed light-grey band between
            hero photo and pricing per Figma 8618:672. Sits outside the rail
            so it can bleed past the rail's side padding. */}
        <WLV5TrustStrip {...trustStrip} />

        {/* V6 "Loved by thousands" eyebrow — mobile-only single line
            between TrustStrip and Pricing per Figma 8782:193
            (WLV5-V6-LOVED-BY-THOUSANDS). */}
        <WLV5LovedByThousands {...lovedByThousands} />

        <div className={styles.wlv5__rail}>
          {/* Desktop-only: BMI qualifier strip between Hero and Pricing. */}
          <div className={styles["wlv5__desktop-only"]}>
            <WLV5BMIBanner {...bmiBanner} />
          </div>

          <WLV5Pricing {...pricing} />

          {/* Mobile post-pricing flow per Figma 8200:271 (current as of
              2026-05-18):
                Insurance Check (with customer photo) → BMI arc →
                Same Molecules → Why GLP-1 → Made Here → Mid-page
                editorial images → Medical Team → Compliance badges →
                Customer Says → FAQ → V6 footer.
              CareSteps removed 2026-05-18 (Figma WLV5-V6-CARE-STEPS-REMOVAL).
          */}
          <div className={styles["wlv5__mobile-only"]}>
            <WLV5InsuranceCheck {...insuranceCheck} />
          </div>
          <div className={styles["wlv5__mobile-only"]}>
            <WLV5BMIBanner {...bmiArc} />
          </div>
          <WLV5SameMolecules {...sameMolecules} />

          <WLV5WhyGLP1 {...whyGlp1} />
          <WLV5MadeHere {...madeHere} />

          {/* Desktop-only: keep legacy 3-step Care Steps for desktop only
              while Figma's removal is mobile-scoped. If desktop confirms
              the removal too, drop entirely. */}
          <div className={styles["wlv5__desktop-only"]}>
            <WLV5CareSteps {...careSteps} />
          </div>

          {/* V6 Mid-page editorial images — mobile-only pair of stacked
              photos between MadeHere and MedicalTeam per Figma 8776:297
              + 8776:300 (WLV5-V6-IMAGE-37-38). */}
          <WLV5MidPageImages {...midPageImages} />

          <WLV5MedicalTeam {...medicalTeam} />

          {/* V6 Compliance badges — mobile-only Board-Cert + HIPAA pair
              below MedicalTeam per Figma 8731:510
              (WLV5-V6-COMPLIANCE-BADGES). */}
          <WLV5ComplianceBadges {...complianceBadges} />

          <WLV5TrustBadges {...trustBadges} />
          {/* Customer Says — 5-card horizontal scroll (Figma 8200:281) */}
          <WLV5CustomerSays {...customerSays} />
          <WLV5FAQ {...faq} />
        </div>

        {/* Desktop-only: Evidence section has no equivalent in mobile Figma. */}
        <div className={styles["wlv5__desktop-only"]}>
          <WLV5Evidence {...evidence} />
        </div>
      </main>

      {/* V6 Footer — mobile-only brown-gradient card per Figma 8782:298
          (WLV5-V6-FOOTER-REDESIGN). Legacy footer kept for desktop only. */}
      <WLV5FooterV6 {...footerV6} />
      <div className={styles["wlv5__desktop-only"]}>
        <WLV5Footer {...footer} />
      </div>

      {/* Sticky bottom action bar — both breakpoints. */}
      <WLV5FloatingCTA {...floatingCta} />
    </div>
  );
}
