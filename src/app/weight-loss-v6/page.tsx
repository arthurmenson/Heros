import type { Metadata } from "next";
import { getWlv5Content } from "@/lib/wlv5/fetch";
import { wlv6FontVars } from "@/lib/wlv6/fonts";
import LogoBar from "@/components/wlv5-new/sections/LogoBar";
import Hero from "@/components/wlv5-new/sections/Hero";
import FinalCTA from "@/components/wlv5-new/sections/FinalCTA";
import TrustMarquee from "@/components/wlv5-new/sections/TrustMarquee";
import TrustStrip from "@/components/wlv5-new/sections/TrustStrip";
import LovedByThousands from "@/components/wlv5-new/sections/LovedByThousands";
import CheckEligibilityCTA from "@/components/wlv5-new/sections/CheckEligibilityCTA";
import Pricing from "@/components/wlv5-new/sections/Pricing";
import InsuranceCheck from "@/components/wlv5-new/sections/InsuranceCheck";
import BMI from "@/components/wlv5-new/sections/BMI";
import SameMolecules from "@/components/wlv5-new/sections/SameMolecules";
import WhyGLP1 from "@/components/wlv5-new/sections/WhyGLP1";
import CareSteps from "@/components/wlv5-new/sections/CareSteps";
import MadeHere from "@/components/wlv5-new/sections/MadeHere";
import CustomerSays from "@/components/wlv5-new/sections/CustomerSays";
import PhysiciansHeading from "@/components/wlv5-new/sections/PhysiciansHeading";
import MedicalTeam from "@/components/wlv5-new/sections/MedicalTeam";
import ComplianceBadges from "@/components/wlv5-new/sections/ComplianceBadges";
import FAQ from "@/components/wlv5-new/sections/FAQ";
import FooterV6 from "@/components/wlv5-new/sections/FooterV6";
import FloatingCTA from "@/components/wlv5-new/sections/FloatingCTA";
import ScrollPerf from "@/components/wlv5-new/util/ScrollPerf";

// ---------------------------------------------------------------------------
// /weight-loss-v6 — full Tailwind + shadcn + Framer Motion rewrite of the v5
// page. Parallel build path: v5 stays live in production while v6 is
// validated. On cutover, this route renames to /weight-loss-v5 and the SCSS
// implementation is deleted.
//
// Backend: reuses the existing Strapi adapter (getWlv5Content) — no Strapi
// schema changes needed. The fixture shape (WLV5Content) is the bridge.
//
// Status: PHASE 1 — Hero section only as proof-of-concept. Other 18
// sections ship in follow-up PRs.
// ---------------------------------------------------------------------------

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWlv5Content();
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: seo.canonicalUrl },
    // Off-index while v6 is under construction — flip to index when the
    // page is feature-complete and v5 is retired.
    robots: { index: false, follow: true },
    openGraph: {
      type: "website",
      title: seo.title,
      description: seo.ogDescription,
      url: seo.canonicalUrl,
      siteName: seo.siteName,
      locale: "en_US",
    },
  };
}

export default async function WLV6Page() {
  const content = await getWlv5Content();

  return (
    <div
      className={`${wlv6FontVars} min-h-screen overflow-x-hidden bg-white antialiased font-jakarta`}
    >
      {/* Scroll-perf helper — sets [data-scrolling] on <html> while the user
          is actively scrolling so globals.css can pause animations + drop
          hover transitions for the duration. Eliminates the most common
          scroll-jank sources on long landing pages. Render-only client
          component — no DOM output. */}
      <ScrollPerf />
      {/* Hide the LeadConnector chat widget on this page at mobile widths
          only. The widget is mounted globally by app/layout.tsx, so we
          can't tree-shake it per-route — but we can suppress it via CSS
          scoped to this page's render tree. Style element is removed
          from the DOM automatically when the user navigates away.
          Desktop keeps the widget; only mobile drops it for the v6
          conversion-page-no-chrome design rule. */}
      <style>
        {`@media (max-width: 767px) { chat-widget { display: none !important; } }`}
      </style>
      {/* Mobile/tablet: no top header per locked Figma mobile frame 8200:271
          — content begins at y=50 with the Hero headline. Desktop (lg+)
          renders a centered "heros." wordmark bar per Figma desktop frame
          8974:1814. LogoBar is `hidden lg:block` so mobile is untouched. */}
      <LogoBar />
      <main className="mx-auto w-full max-w-[430px] md:max-w-[768px] lg:max-w-[1248px]">
        {/* All v5 mobile sections ported to Tailwind + Framer Motion.
            Desktop breakpoints kick in at md (768px) and lg (1024px).
            At lg+, the wrapper widens to 1248px (Figma desktop content
            area = 1440 canvas - 96px gutters × 2) which activates the
            existing `lg:` classes in each section component.
            Reads from Strapi via the existing adapter (TS fixture fallback). */}
        <Hero
          headline={{
            leading: content.hero.mobile?.headline.leading ?? "Weight Loss",
            trailing:
              content.hero.mobile?.headline.trailing.trimStart() ??
              "That actually Works.",
          }}
          price={{
            prefix: content.hero.mobile?.price.prefix ?? "Start",
            amount: content.hero.mobile?.price.amount ?? "$149",
            suffix:
              content.hero.mobile?.price.suffix ??
              "/ first Mo. then $199 Cancel anytime",
          }}
          image={{
            src: content.hero.mobile?.image?.src ?? content.hero.image.src,
            alt: content.hero.mobile?.image?.alt ?? content.hero.image.alt,
          }}
          bullets={content.hero.mobile?.bullets ?? []}
          primaryCta={content.hero.primaryCta}
        />

        {/* Loved by thousands — Figma 8782:193 (y=630, BEFORE TrustStrip) */}
        <LovedByThousands label={content.lovedByThousands.label} />

        {/* Trust Strip — Figma 8618:672 (y=654) */}
        <TrustStrip items={content.trustStrip.items} />

        {/* Pricing — Figma 8200:389 / 8599:189 / 8618:666 (y=734) */}
        <Pricing
          heading={content.pricing.heading}
          tiers={content.pricing.compounded.tiers}
          bullets={content.pricing.compounded.bullets}
          payment={{
            label: content.pricing.payment.label,
            icons: content.pricing.payment.icons,
          }}
        />

        {/* Trust Marquee — Figma 8729:214 (y=1111, AFTER Pricing) */}
        <TrustMarquee
          headline={content.trustMarquee.headline}
          logos={content.trustMarquee.logos}
        />

        {/* Gradient CTA — Figma 8200:411 (y=1403, between TrustMarquee and InsuranceCheck) */}
        <div className="px-2">
          <CheckEligibilityCTA
            label={content.pricing.cta.label}
            href={content.pricing.cta.href}
          />
        </div>

        {/* Insurance Check — Figma 8200:334 + 8475:94 + 8200:274 */}
        {content.insuranceCheck.photo && (
          <InsuranceCheck
            photo={content.insuranceCheck.photo}
            headline={content.insuranceCheck.headline}
            note={content.insuranceCheck.note}
            cta={content.insuranceCheck.cta}
            disclaimer={content.insuranceCheck.disclaimer ?? ""}
          />
        )}

        {/* BMI arc — Figma 8200:372 + 8200:350 */}
        <BMI
          headline={content.bmiArc.headline}
          tagline={content.bmiArc.tagline}
          showArc={content.bmiArc.showArc}
        />

        {/* Same Molecules — Figma 8200:335 (+ Zepbound stat overlay 8200:344
            + body text 8213:574 inside the cream card) */}
        <SameMolecules
          headline={content.sameMolecules.headline}
          subtext={
            (content.sameMolecules as { subtext?: string }).subtext ?? undefined
          }
          body={
            (content.sameMolecules as { body?: string }).body ?? undefined
          }
          wordmark={content.sameMolecules.wordmark}
          cta={content.sameMolecules.cta}
        />

        {/* Why GLP-1 — Figma 8200:446 */}
        <WhyGLP1
          headline={content.whyGlp1.headline}
          subhead={content.whyGlp1.subhead}
          centerImage={content.whyGlp1.centerImage}
          mechanisms={content.whyGlp1.mechanisms}
          disclaimer={content.whyGlp1.disclaimer}
        />

        {/* Care Steps — "How It Works" 3-step process. Pulled from the
            Strapi block.wlv5-care-steps component. Placed between WhyGLP1
            (the science) and MadeHere (the trust) so it tells a coherent
            "here's how to get it" story right after the medication
            explanation. */}
        <CareSteps
          eyebrow={content.careSteps.eyebrow}
          headingPrimary={
            typeof content.careSteps.heading === "string"
              ? content.careSteps.heading
              : content.careSteps.heading.primary
          }
          headingEmphasis={
            typeof content.careSteps.heading === "string"
              ? undefined
              : content.careSteps.heading.emphasis
          }
          subhead={content.careSteps.subhead}
          steps={content.careSteps.steps}
        />

        {/* Made Here — Figma 8618:719 */}
        {content.madeHere.mapImage && (
          <MadeHere
            headline={content.madeHere.headline}
            body={content.madeHere.body}
            networkLabel={content.madeHere.networkLabel}
            networkValue={content.madeHere.networkValue}
            mapImage={content.madeHere.mapImage}
            credentials={content.madeHere.credentials ?? []}
            features={content.madeHere.features ?? []}
          />
        )}

        {/* MidPageImages intentionally NOT rendered on v6. Strapi still
            holds the references (block.wlv5-mid-page-images, media IDs
            ~953/954/955) for legacy v5 use; v6 goes MadeHere → CustomerSays
            directly. */}

        {/* Customer Says — Figma 8200:281 */}
        <CustomerSays
          heading={content.customerSays.heading}
          cards={content.customerSays.cards}
        />

        {/* Physicians heading — Figma 8200:327 */}
        <PhysiciansHeading label="Care from board-certified U.S. physicians." />

        {/* Medical Team V6 carousel — Figma 8731:474 */}
        <MedicalTeam doctors={content.medicalTeam.doctors} />

        {/* Compliance badges — Figma 8731:510 */}
        <ComplianceBadges
          boardCert={content.complianceBadges.boardCert}
          hipaa={content.complianceBadges.hipaa}
        />

        {/* FAQ — Figma 8475:106 (multi-open, all expanded by default) */}
        <FAQ heading={content.faq.heading} items={content.faq.items} />

        {/* Final CTA — Figma desktop frame 8974:2374 (hidden lg:block).
            Closing CTA band between FAQ and Footer. Reuses existing
            hero.primaryCta + pricing.cta hrefs — no new URL surface. */}
        <FinalCTA
          primaryCta={content.hero.primaryCta}
          secondaryCta={{
            label: "Check eligibility — 60sec",
            href: content.pricing.cta.href,
          }}
        />
      </main>

      {/* V6 Footer — Figma 8782:298 (mobile) + 8974:2383 (desktop). Footer
          shares the same responsive wrapper widening from 1080→1248 at lg+. */}
      <div className="mx-auto w-full max-w-[430px] md:max-w-[768px] lg:max-w-[1248px]">
        <FooterV6
          wordmarkSvg={content.footerV6.wordmarkSvg}
          centerImage={content.footerV6.centerImage}
          bottomImage={content.footerV6.bottomImage}
          disclaimer={content.footerV6.disclaimer}
          navLinks={content.footerV6.navLinks}
          contacts={content.footerV6.contacts}
          copyright={content.footerV6.copyright}
        />
      </div>

      {/* Sticky bottom action bar */}
      <FloatingCTA
        showAfterPx={content.floatingCta.showAfterPx}
        hideNearFooterPx={content.floatingCta.hideNearFooterPx}
        pricePrefix={content.floatingCta.pricePrefix ?? ""}
        cta={content.floatingCta.cta}
        dismissLabel={content.floatingCta.dismissLabel}
      />
    </div>
  );
}
