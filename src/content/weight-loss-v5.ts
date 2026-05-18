/**
 * WLV5 content fixtures — typed, Strapi-shaped placeholders.
 *
 * These mirror the shape of the future Strapi `block.wlv5-*` components
 * exactly (per `src/schemas/strapi/weight-loss-v5.ts` — landing in Step 2-full).
 * When the Strapi backend goes live, the page swap is:
 *
 *   const data = await fetchWlv5();        // before: import from this file
 *   <WLV5Hero {...data.hero} />            // unchanged
 *
 * Until then, the page reads from these consts. Editing here is *temporary*
 * editorial work — don't add layout logic, only content.
 */

import type { WLV5HeroProps } from "@/components/system/WLV5Hero";
import type { WLV5PricingProps } from "@/components/system/WLV5Pricing";
import type { WLV5EvidenceProps } from "@/components/system/WLV5Evidence";
import type { WLV5SameMoleculesProps } from "@/components/system/WLV5SameMolecules";
import type { WLV5FloatingCTAProps } from "@/components/system/WLV5FloatingCTA";
import type { WLV5BMIBannerProps } from "@/components/system/WLV5BMIBanner";
import type { WLV5InsuranceCheckProps } from "@/components/system/WLV5InsuranceCheck";
import type { WLV5WhyGLP1Props } from "@/components/system/WLV5WhyGLP1";
import type { WLV5MadeHereProps } from "@/components/system/WLV5MadeHere";
import type { WLV5FooterProps } from "@/components/system/WLV5Footer";
import type { WLV5FAQProps } from "@/components/system/WLV5FAQ";
import type { WLV5MedicalTeamProps } from "@/components/system/WLV5MedicalTeam";
import type { WLV5TrustBadgesProps } from "@/components/system/WLV5TrustBadges";
import type { WLV5TestimonialProps } from "@/components/system/WLV5Testimonial";
import type { WLV5CareStepsProps } from "@/components/system/WLV5CareSteps";

// ===========================================================================
// SHARED CTA HREF
// ===========================================================================
const INTAKE_URL = "https://patient.heroshealth.com/intake/mv-96wsi6";

// ===========================================================================
// HERO — current shape (Phase 1+2). Mobile-revised shape ships in Phase 2.
// ===========================================================================
export const hero: WLV5HeroProps = {
  eyebrowPrice: "FROM $149/mo",
  eyebrowMeta: "Doctor-prescribed · Compounded in USA",
  headline: "GLP-1 medication should NOT cost $1,000+",
  subtext:
    "From $149/mo. Compounded in USA. Doctor-prescribed. Ships in 2–4 days. Not all GLP-1s are created equal.",
  primaryCta: {
    label: "Start GLP-1 Assessment →",
    href: INTAKE_URL,
  },
  secondaryCta: {
    label: "Check eligibility — free",
    href: INTAKE_URL,
  },
  rating: {
    stars: 5,
    summary: "4.8 from 2,400+ patients",
  },
  trust: [
    { icon: "/wlv5/us-flag.png", label: "Compounded in the USA" },
    { icon: "/wlv5/shield.png", label: "FDA-registered facilities" },
  ],
  image: {
    src: "/wlv5/hero.png",
    alt: "Hand holding a Heros-branded GLP-1 medication vial",
  },
  // Mobile-specific content per revised Figma 8618:160 — Plus Jakarta Sans
  // two-color headline + gradient-text price + 3 check-circle bullets.
  // If you want mobile to fall back to desktop content, remove this block.
  mobile: {
    // Figma 8618:165 updated 2026-05-17 — note lowercase "actually" + period
    headline: {
      leading: "Weight Loss",
      trailing: " That actually Works.",
    },
    // Figma 8618:166 updated 2026-05-17 — full pricing transparency inline
    price: {
      prefix: "Start",
      amount: "$149",
      suffix: "/ first Mo. then $199 Cancel anytime",
    },
    // Figma 8618:545 / 8618:548 updated 2026-05-17 — now 2 bullets instead of 3
    bullets: [
      { label: "Same price, every dose." },
      { label: "No Insurance required" },
    ],
    // Mobile uses a distinct product shot — vial + pen, horizontal composition
    // per Figma 8618:160. Desktop's hero image is vial-only (vertical).
    image: {
      src: "/wlv5/hero-mobile.png",
      alt: "Hand holding a Heros-branded GLP-1 vial alongside an injection pen",
    },
  },
};

// ===========================================================================
// TRUST STRIP — mobile-only band below hero photo (Figma 8618:672)
// ===========================================================================
// Icons sourced from Figma directly via scripts/export-figma-wlv5-assets.ts
// (nodes 8618:675 = image 29 = left flag, 8618:681 = image 30 = right
// shield/badge). The shield is still a designer placeholder per the layer
// note; we render whatever Figma ships today so the page mirrors the
// design without any local interpretation.
export const trustStrip = {
  items: [
    {
      icon: {
        src: "/wlv5/trust-strip-image-29.png",
        alt: "Compounded in the USA flag icon",
        width: 33,
        height: 24,
      },
      heading: "Compounded in the USA",
      subhead: "By state-licensed pharmacies",
    },
    {
      icon: {
        src: "/wlv5/trust-strip-image-30.png",
        alt: "US-Licensed Pharmacies icon",
        width: 24,
        height: 24,
      },
      // Figma 8618:683 updated 2026-05-17 — was "FDA-Registered Facilities"
      heading: "US-Licensed Pharmacies",
      subhead: "Registered & Inspected",
    },
  ],
} as const;

// ===========================================================================
// SAME MOLECULES — Figma 8200:335 mobile-only cream callout
// Cream card (#ffdca7) with Recoleta headline + big "heros." wordmark
// SVG + dark pill CTA at the bottom.
// ===========================================================================
export const sameMolecules = {
  headline: "The same molecules behind today's leading GLP-1s",
  // Figma 8200:387 — new subtext overlay inside the cream callout, sits below
  // the headline and above the heros wordmark SVG. Added 2026-05-17.
  subtext: "At a fraction of the price",
  // Figma 8213:574 — body paragraph below the CTA, inside the cream card.
  // Recoleta 12/15 -0.03em color #1E293B.
  body: "Heros offers compounded tirzepatide and semaglutide — prepared by U.S.-licensed pharmacies, doctor-prescribed, shipped to your door.",
  wordmark: {
    src: "/wlv5/heros-wordmark.svg",
    alt: "Heros wordmark",
  },
  cta: {
    label: "Start GLP-1 Assessment →",
    href: INTAKE_URL,
  },
} as const;

// ===========================================================================
// BMI ELIGIBILITY BANNER — Figma 8585:185 (desktop) / 8200:372 (mobile)
// ===========================================================================
export const bmiBanner: WLV5BMIBannerProps = {
  headline: "BMI 27+?",
  tagline: "You may qualify. A simple first step toward your GLP-1 journey.",
  cta: {
    label: "60-second eligibility quiz →",
    href: INTAKE_URL,
  },
};

// Mobile-flow variant — Figma 8200:372 + 8200:350 (heading + arc card).
// Mounted between Insurance Check and Same Molecules. Renders heading +
// subhead atop a light-grey rounded card containing the BMI scale SVG.
export const bmiArc: WLV5BMIBannerProps = {
  headline: "BMI 27+? You may qualify.",
  tagline: "A simple first step toward your GLP-1 journey.",
  showArc: true,
};

// ===========================================================================
// INSURANCE CHECK — Figma 8200:334 + 8475:94 + 8200:274
// Customer photo above + heading + subhead + black pill CTA + disclaimer.
// Sits in the mobile flow between the Pricing gradient CTA and BMI banner.
// ===========================================================================
export const insuranceCheck: WLV5InsuranceCheckProps = {
  photo: {
    src: "/wlv5/testimonial-1.png",
    alt: "Heros customer showing weight-loss progress",
    width: 668,
    height: 874,
  },
  headline: "Check your insurance - free",
  note: "See if GLP-1 medication may be covered",
  cta: {
    label: "Start your GLP-1 Assessment →",
    href: INTAKE_URL,
  },
  disclaimer:
    "*Individual results may vary. Consult healthcare provider.",
};

// ===========================================================================
// PRICING — "Why pay $1,000+?" comparison (Figma 8585:249 / 8612:163)
// ===========================================================================
export const pricing: WLV5PricingProps = {
  eyebrow: "Compounded GLP-1s",
  heading: "Compounded GLP-1s",
  comparison: {
    heading: "Why pay $1,000+? Same molecule. Different price.",
  },
  compounded: {
    tiers: [
      {
        id: "monthly",
        label: "Monthly",
        introBadge: "INTRO OFFER",
        price: "$149",
        priceSuffix: "first month",
        per: "/month",
        note: "Then $199/mo · Cancel anytime",
      },
      {
        id: "3month",
        label: "3-Month",
        badgeLabel: "SAVE $102",
        introBadge: "BEST VALUE",
        price: "$165",
        priceSuffix: "per month",
        per: "/month",
        note: "$495 billed once · Cancel anytime",
      },
    ],
    bullets: ["Cancel anytime", "No insurance needed", "No hidden fees"],
  },
  payment: {
    label: "Buy now, Pay later with",
    icons: [
      // Sourced directly from Figma 8618:669 / 8618:670 via the exporter.
      { src: "/wlv5/pricing-image-1.png", alt: "Klarna" },
      { src: "/wlv5/pricing-image-2.png", alt: "Afterpay" },
    ],
  },
  brand: {
    heros: {
      label: "Heros",
      price: "$165",
      per: "/month",
      features: [
        "Same active ingredient",
        "No insurance needed",
        "No hidden membership",
      ],
    },
    others: {
      label: "Others",
      price: "$1,000",
      priceStrikethrough: true,
      per: "/month",
      features: [
        "In-person visits",
        "Insurance often required",
        "Limited availability",
      ],
    },
  },
  cta: {
    label: "Check Eligibility — 60 sec",
    href: INTAKE_URL,
  },
};

// ===========================================================================
// WHY GLP-1 HELPS — mobile creative diagram (Figma 8200:446) / desktop split
// ===========================================================================
export const whyGlp1: WLV5WhyGLP1Props = {
  headline: "Why GLP-1 Helps With Weight Loss",
  subhead:
    "GLP-1 medications work by targeting several factors involved in weight gain.",
  centerImage: {
    src: "/wlv5/why-glp1-vial.png",
    alt: "Hand holding a compounded Heros GLP-1 vial — central illustration showing mechanism of action",
  },
  mechanisms: [
    { label: "Reduces food cravings" },
    { label: "Helps you feel full longer" },
    { label: "Improves blood sugar response" },
    { label: "Helps control appetite" },
  ],
  disclaimer:
    "Many patients report consistent weight loss when used under medical supervision.",
};

// ===========================================================================
// MADE HERE — trust band w/ US map (mobile + desktop)
// ===========================================================================
export const madeHere: WLV5MadeHereProps = {
  // Figma 8618:721 — exact: "Made here.Trusted here." (no space between
  // sentences). Per design-lock rule, do not add a space.
  headline: "Made here.Trusted here.",
  // Figma 8618:722 — exact rendered text. Note: "operation" (not
  // "operating") matches Figma copy verbatim; no trailing period.
  body: "Every Heros prescription is compounded in the United States by licensed pharmacies operation in FDA-registered facilities",
  networkLabel: "Pharmacy Network",
  networkValue: "Active in 46 States",
  mapImage: {
    src: "/wlv5/madehere-map.png",
    alt: "Map of the United States with Heros pharmacy network markers",
  },
  credentials: [
    {
      // Sourced directly from Figma 8618:731 via the exporter.
      icon: { src: "/wlv5/madehere-icon-503a.svg", alt: "" },
      label: "503A LICENSED",
    },
    {
      // Sourced directly from Figma 8618:735 via the exporter.
      icon: { src: "/wlv5/madehere-icon-fda.svg", alt: "" },
      label: "FDA - REGISTERED",
    },
    {
      // Sourced directly from Figma 8618:739 via the exporter.
      icon: { src: "/wlv5/madehere-icon-usp.svg", alt: "" },
      label: "USP <797>",
    },
  ],
  // Figma 8618:743 — exactly 3 feature rows (Frame 7 / Frame 8 / Frame 9).
  // The "Same active ingredient..." line was design drift and is removed.
  features: [
    "Third party tested for purity and potency on every batch",
    "LegitScript Certified - verified safe and legal",
    "Prescribed by US doctors licensed in your state",
  ],
  featureCheckIcon: {
    src: "/wlv5/icon-checkmark-circle.svg",
    alt: "",
  },
};

// ===========================================================================
// CUSTOMER SAYS — Figma 8200:281 updated 2026-05-17
// 5 real attributed testimonials (was 4 placeholder Rebecca F. cards).
// Each: initial circle, optional photo overlay, name + meta + rating + quote.
// This fixes the 🔴 Critical "fake testimonials" finding from the Phase -1
// design critique.
// ===========================================================================
export const customerSays = {
  // Figma 8200:282 (rendered text) — was "What Customer Says", updated by
  // designer to "Their Journey With Heros" 2026-05-17. Layer name in Figma
  // remains stale ("Heading 2 → What Customer Says") — per
  // FIGMA_FRESHNESS_CHECK.md HARD RULE, always trust rendered text from
  // get_design_context, never the layer name.
  heading: "Their Journey With Heros",
  cards: [
    {
      initial: "H",
      initialBg: "#f4e8da",
      // Sourced directly from Figma 8777:302 via the exporter.
      photo: {
        src: "/wlv5/customersays-harriet-photo.png",
        alt: "Harriet M.",
      },
      name: "Harriet M.",
      meta: "Phoenix, AZ · 22 lbs · 4 months",
      rating: 5,
      quote:
        "First week was rough — some nausea. Doctor adjusted my dose and it got way easier. Down 22 in four months.",
    },
    {
      initial: "M",
      initialBg: "#fbf4ea",
      name: "Marcus T.",
      meta: "Austin, TX · 28 lbs · 5 months",
      rating: 5,
      quote:
        "My regular doctor route was a mess of back-and-forth. This was way simpler. Five months in, still going.",
    },
    {
      initial: "P",
      initialBg: "#f7efe6",
      name: "Priya R.",
      meta: "Brooklyn, NY · 18 lbs · 3 months",
      rating: 5,
      quote:
        "Took the quiz on lunch break. A real doctor messaged me the next morning. Three months in, down a size and a half.",
    },
    {
      initial: "J",
      initialBg: "#f4e8da",
      name: "James L.",
      meta: "Denver, CO · 31 lbs · 6 months",
      rating: 5,
      quote:
        "I'm 52, tried plenty over the years — this one stuck. Portion sizes shrank on their own. Belt down two notches.",
    },
    {
      initial: "M",
      initialBg: "#fbf4ea",
      name: "Megan B.",
      meta: "Miami, FL · 24 lbs · 4 months",
      rating: 5,
      quote:
        "What surprised me was the follow-ups. Every couple weeks someone checks in. My energy is back.",
    },
  ],
} as const;

// ===========================================================================
// CUSTOMER TESTIMONIAL — legacy single-card; retained for shape backwards-
// compat but no longer mounted in page.tsx (Figma uses the 4-card scroller).
// ===========================================================================
export const testimonial: WLV5TestimonialProps = {
  image: {
    src: "/wlv5/testimonial-1.png",
    alt: "Customer showing weight-loss progress with visible-results calendar overlay",
  },
  quote:
    "The support was amazing and I lost 35 pounds in 4 months. The process was so simple — assessment, doctor review, and my treatment shipped right to my door.",
  attribution: "Rebecca F.",
  disclaimer: "*Individual results may vary. Consult healthcare provider.",
};

// ===========================================================================
// CARE STEPS — "Your care, made simple. Guided by experts." 3-step process
// ===========================================================================
export const careSteps: WLV5CareStepsProps = {
  eyebrow: "HOW IT WORKS",
  heading: {
    primary: "Your care, made simple.",
    emphasis: "Guided by experts.",
  },
  subhead: "Simple, clinician-guided care in three seamless steps.",
  steps: [
    {
      number: "STEP 01",
      title: "Complete your assessment",
      description:
        "Answer a few questions about your health and goals — it takes about 60 seconds.",
      image: {
        src: "/wlv5/step-1-assessment.png",
        alt: "Phone screen showing the Heros health assessment intake form",
      },
    },
    {
      number: "STEP 02",
      title: "Medical Review",
      description:
        "A licensed clinician reviews your information and determines eligibility for treatment.",
      image: {
        src: "/wlv5/step-2-review.png",
        alt: "Clinician reviewing patient information on a tablet",
      },
    },
    {
      number: "STEP 03",
      title: "Fast Delivery",
      description:
        "If approved, your order ships fast and discreetly to your door — typically in 2–4 days.",
      image: {
        src: "/wlv5/step-3-delivery.png",
        alt: "Heros-branded box and medication vial delivered discreetly",
      },
    },
  ],
  features: ["100% Online and Secure", "Clinician Guided", "Discreet Shipping to Your Door"],
};

// ===========================================================================
// MEDICAL TEAM — Figma "Meet Your Medical Team" section
// ===========================================================================
// Figma 8200:326 + 8731:474 updated 2026-05-17:
// - Subhead simplified
// - Expanded from 1 doctor to 3 (horizontal scroll)
// - Bios rewritten; school logos removed in new design
// Dr. Amber Patel's credentials changed from Internal Medicine to Family
// Medicine in the new bio — confirm with clinical team before launch.
export const medicalTeam: WLV5MedicalTeamProps = {
  heading: "Meet Your Medical Team",
  subhead: "Care from board-certified U.S. physicians.",
  doctors: [
    {
      name: "Dr. Amber Patel",
      credentials: "",
      bio: "Board-certified, Family Medicine. Metabolic health and long-term weight management. Evidence-based and direct.",
      image: {
        src: "/wlv5/dr-amber-patel-figma.png",
        alt: "Dr. Amber Patel, board-certified Family Medicine physician",
      },
    },
    {
      name: "Dr. Scott Sanderson",
      credentials: "",
      bio: "Emergency Medicine, MD. Telehealth-experienced prescriber for adults seeking GLP-1 weight and metabolic care.",
      image: {
        src: "/wlv5/dr-scott-sanderson.png",
        alt: "Dr. Scott Sanderson, Emergency Medicine MD",
      },
    },
    {
      name: "Dr. Scott Nass",
      credentials: "",
      bio: "Family Medicine. Preventive and chronic-condition care including weight and metabolic health.",
      image: {
        src: "/wlv5/dr-scott-nass.png",
        alt: "Dr. Scott Nass, Family Medicine physician",
      },
    },
  ],
};

// ===========================================================================
// TRUST BADGES — HIPAA, FDA, Board-Certified, SSL, 100% Satisfaction
// ===========================================================================
export const trustBadges: WLV5TrustBadgesProps = {
  badges: [
    { src: "/wlv5/badge-hipaa.png", alt: "HIPAA Compliant" },
    { src: "/wlv5/badge-fda.png", alt: "FDA Registered Facility" },
    { src: "/wlv5/badge-board-cert.png", alt: "Board-Certified Physicians" },
    { src: "/wlv5/badge-ssl.png", alt: "SSL Secure Site" },
    { src: "/wlv5/badge-100-satisfaction.png", alt: "100% Satisfaction Guarantee" },
  ],
};

// ===========================================================================
// FAQ — accordion, content matches Strapi /api/faqs entries already cleaned
// ===========================================================================
// Figma 8475:106 updated 2026-05-17 — all 5 questions + answers rewritten
// to be product-specific to the GLP-1 program (was generic Heros-platform Q&A).
export const faq: WLV5FAQProps = {
  heading: "Questions",
  items: [
    {
      question: "What is the Heros GLP-1 program?",
      answer:
        "A flat-fee telehealth program for compounded GLP-1 weight-loss medications — semaglutide and tirzepatide. $149 your first month, then $199/mo (or $165/mo on the 3-month plan). Every prescription is reviewed by a board-certified U.S. physician and dispensed by a 503A pharmacy that meets USP <797> sterile-prep standards.",
    },
    {
      question: "Am I eligible for GLP-1 therapy?",
      answer:
        "Most adults with a BMI of 27+ qualify, especially with weight-related conditions like high blood pressure or type-2 diabetes. A board-certified U.S. physician reviews your intake before any prescription. The 60-second eligibility quiz tells you in seconds — no card required.",
    },
    {
      question: "How does the program work?",
      answer:
        "Take the 60-second eligibility quiz. A licensed clinician reviews your case within 24 hours. If approved, your medication ships in 2–4 days from a 503A pharmacy. Built-in follow-ups for dose titration, side-effect support, and progress check-ins.",
    },
    {
      question: "What side effects should I expect?",
      answer:
        "Mild nausea, fatigue, and digestive changes are common in the first few weeks as your body adjusts to GLP-1 therapy. Your clinician titrates your dose gradually to minimize side effects, and direct messaging is included if you need to flag anything or slow the schedule.",
    },
    {
      question: "What if I'm not medically approved?",
      answer:
        "You pay nothing. A licensed physician reviews every case, and if you don't qualify medically, you get a 100% refund — no questions asked. Your card isn't charged until a doctor approves treatment.",
    },
  ],
};

// ===========================================================================
// FOOTER — Figma mobile + desktop dark navy footer with badges + wordmark
// ===========================================================================
export const footer: WLV5FooterProps = {
  badges: {
    legitScript: {
      src: "/wlv5/badge-legitscript.png",
      alt: "LegitScript Certified",
    },
    madeInUsa: {
      src: "/wlv5/badge-made-in-usa.png",
      alt: "Made in USA",
    },
  },
  disclaimer:
    "Compounded medications are not FDA-approved. The FDA does not verify the safety, effectiveness, or quality of compounded medications. Compounded drugs are prepared by state-licensed pharmacies for individual patients pursuant to a valid prescription. Individual results vary.",
  supportLinks: [
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Contact us", href: "/contact" },
    { label: "Returns & Refunds", href: "/terms-of-service" },
    { label: "FAQ", href: "/faq" },
  ],
  contactEmail: "Info@heroshealth.com",
  social: {
    facebook: "https://www.facebook.com/heroshealth",
    instagram: "https://www.instagram.com/1heroshealth",
    linkedin: "https://www.linkedin.com/company/heroshealth",
  },
  copyright: "© 2026 Heros. All rights reserved.",
  displayWordmark: "heros.",
};

// ===========================================================================
// EVIDENCE — "Rooted in evidence-based care" (Figma 8624:178)
// ===========================================================================
export const evidence: WLV5EvidenceProps = {
  heroImage: {
    src: "/wlv5/evidence-hero.png",
    alt: "Editorial photo of clinician reviewing GLP-1 research papers",
  },
  eyebrow: "BUILT ON THE SCIENCE",
  headline: "Rooted in evidence-based care.",
  subhead:
    "Heros is built around the same active GLP-1 molecules studied in landmark peer-reviewed obesity-medicine research — prescribed by U.S.-licensed physicians and compounded by 503A pharmacies.",
  cards: [
    {
      image: {
        src: "/wlv5/molecule-semaglutide.png",
        alt: "Semaglutide molecule visualization",
      },
      tag: "GLP-1 receptor agonist",
      title: "Semaglutide",
      description:
        "Mimics the body's own GLP-1 hormone — quieting appetite signals between meals, slowing gastric emptying, and supporting healthier blood-sugar response.",
      studied: {
        label: "STUDIED IN",
        text: "STEP-1, STEP-3, STEP-4 and STEP-8 trials in adults with obesity or overweight with related conditions.",
      },
      references: {
        label: "REFERENCES",
        text: "Wilding J. et al., NEJM 2021;384:989–1002. Davies M. et al., Lancet 2021;397:971–984. JAMA 2021;325:1414–1425.",
      },
    },
    {
      image: {
        src: "/wlv5/molecule-tirzepatide.png",
        alt: "Tirzepatide molecule visualization",
      },
      tag: "Dual GIP + GLP-1 agonist",
      title: "Tirzepatide",
      description:
        "Acts on two metabolic receptors at once — GLP-1 and GIP — for compound effects on appetite regulation, satiety, and post-meal glucose handling.",
      studied: {
        label: "STUDIED IN",
        text: "SURMOUNT-1, SURMOUNT-2 and SURPASS trials in adults with obesity, overweight, or type-2 diabetes.",
      },
      references: {
        label: "REFERENCES",
        text: "Jastreboff A. et al., NEJM 2022;387:205–216. Garvey W. et al., Nature Medicine 2022;28:2083–2091.",
      },
    },
  ],
  disclaimer:
    "All cited trials and journal articles study the active molecules. Heros is a telehealth platform that prescribes compounded versions of these molecules through U.S.-licensed physicians and 503A pharmacies; Heros itself is not the subject of these studies.",
};

// ===========================================================================
// FLOATING CTA — sticky bottom bar
// ===========================================================================
export const floatingCta: WLV5FloatingCTAProps = {
  showAfterPx: 480,
  hideNearFooterPx: 240,
  pricePrefix: "From $149/mo",
  cta: {
    label: "Start GLP-1 Assessment →",
    href: INTAKE_URL,
  },
  dismissLabel: "Hide this action bar",
};

// ===========================================================================
// MOBILE SNAPSHOT — Option C: image-map render with targeted click zones
// ===========================================================================
// Pixel-perfect, zero-drift mobile rendering. The page IS the Figma mobile
// frame (8200:271) exported as PNG. Users can scroll/read freely; only the
// CTA-button overlays route to intake.
//
// Click zones use percentage positioning relative to the image dimensions,
// so they survive responsive scaling. Adjust topPct values after visual QA
// on a real device — initial values are estimates based on Figma section
// order (hero / pricing / insurance / final CTA).
//
// Source PNG lives at /public/wlv5/figma-mobile-snapshot.png (368x7968).
export const mobileSnapshot = {
  image: {
    src: "/wlv5/figma-mobile-snapshot.png",
    alt: "Heros GLP-1 weight loss program — from $149 your first month. Doctor-prescribed compounded semaglutide and tirzepatide from U.S.-licensed pharmacies.",
    width: 368,
    height: 7968,
  },
  href: INTAKE_URL, // fallback / legacy whole-image target
  ariaLabel: "Heros GLP-1 weight loss program",
  // Initial estimates for the 4 primary CTAs in the mobile Figma flow.
  // Tune topPct on real-device QA. Generous heightPct (5%) ensures the
  // button is easy to tap even if positions are slightly off.
  clickZones: [
    {
      topPct: 22,
      leftPct: 6,
      widthPct: 88,
      heightPct: 5,
      href: INTAKE_URL,
      ariaLabel: "Start GLP-1 assessment — hero",
    },
    {
      topPct: 42,
      leftPct: 6,
      widthPct: 88,
      heightPct: 5,
      href: INTAKE_URL,
      ariaLabel: "Check eligibility — pricing section",
    },
    {
      topPct: 55,
      leftPct: 6,
      widthPct: 88,
      heightPct: 5,
      href: INTAKE_URL,
      ariaLabel: "Check insurance coverage",
    },
    {
      topPct: 92,
      leftPct: 6,
      widthPct: 88,
      heightPct: 5,
      href: INTAKE_URL,
      ariaLabel: "Start GLP-1 assessment — final CTA",
    },
  ],
} as const;

// ===========================================================================
// SEO / metadata — used by generateMetadata in page.tsx
// ===========================================================================
export const seo = {
  canonicalUrl: "https://heroshealth.com/weight-loss-v5",
  title: "GLP-1 medication should NOT cost $1,000+ | HerosHealth",
  description:
    "Start GLP-1 weight loss from $149 your first month. Doctor-prescribed compounded semaglutide and tirzepatide from U.S.-licensed pharmacies. 4.8 from 2,400+ patients. Cancel anytime.",
  ogDescription:
    "From $149/mo. Compounded in USA. Doctor-prescribed. Ships in 2-4 days.",
  twitterDescription:
    "From $149/mo. Doctor-prescribed compounded GLP-1 from U.S.-licensed pharmacies.",
  defaultOgImage:
    "https://cdn.prod.website-files.com/682f5a8cf58ac9034f80ba80/690efb47328a3e0af978004d_New%20Project%20(15).png",
  siteName: "Heros Health",
  twitterHandle: "@heroshhealth",
} as const;

// ===========================================================================
// V6 SECTIONS (Figma WLV5-V6-* deferred items, surfaced 2026-05-18)
// ===========================================================================

// Figma 8729:214 — Mobile · Trust marquee. Cream-bg band with 2-line eyebrow
// + horizontally scrolling press logos.
export const trustMarquee = {
  headline: {
    line1: "Backed by clinical guidance.",
    line2: "Built for real life.",
  },
  // 7 unique logos; component will duplicate for seamless CSS marquee loop.
  // Fonts/sizes are per Figma 8729:218-224.
  logos: [
    { label: "healthline", sizePx: 16 },
    { label: "WebMD", sizePx: 17, trackingPx: -0.4 },
    { label: "verywell health", sizePx: 14, weight: "medium" as const },
    {
      label: "Forbes HEALTH",
      sizePx: 14,
      font: "serif" as const,
    },
    { label: "THE OBESITY SOCIETY", sizePx: 10, trackingPx: 1.2 },
    { label: "MAYO CLINIC", sizePx: 12, trackingPx: 1.4 },
    { label: "THE ENDOCRINE SOCIETY", sizePx: 10, trackingPx: 1.2 },
  ],
} as const;

// Figma 8782:193 — Single "Loved by thousands" line above pricing.
export const lovedByThousands = {
  label: "Loved by thousands",
} as const;

// Figma 8776:297 + 8776:300 — Two stacked editorial photos between MadeHere
// and CustomerSays. Both assets pulled from Figma 2026-05-18 (see
// scripts/export-figma-wlv5-assets.ts NODE_MAP).
// Order matches Figma top→bottom: image 39 (8863:469) is the new topmost
// photo, followed by image 37 (8776:297) and image 38 (8776:300). Sourced
// directly via scripts/export-figma-wlv5-assets.ts NODE_MAP.
export const midPageImages = {
  imageOne: {
    // Figma 8863:469 — 331×444, topmost (NEW v6)
    src: "/wlv5/midpage-image-39.png",
    alt: "Editorial lifestyle photo of a Heros patient",
    width: 662, // 331 × 2 (export script uses 2x scale)
    height: 888,
  },
  imageTwo: {
    // Figma 8776:297 — 331×260
    src: "/wlv5/midpage-image-37.png",
    alt: "Editorial lifestyle photo of a Heros patient",
    width: 662,
    height: 520,
  },
  imageThree: {
    // Figma 8776:300 — 330×328
    src: "/wlv5/midpage-image-38.png",
    alt: "Editorial lifestyle photo of a Heros patient",
    width: 660,
    height: 656,
  },
} as const;

// Figma 8731:510 — Board-Certified + HIPAA badge pair below MedicalTeam.
export const complianceBadges = {
  boardCert: {
    src: "/wlv5/badge-board-cert.png",
    alt: "Board-Certified Physicians",
  },
  hipaa: {
    src: "/wlv5/badge-hipaa.png",
    alt: "HIPAA Compliant",
  },
} as const;

// Figma 8782:298 — V6 Footer redesign. Brown gradient card with simplified
// nav (Terms / Privacy / Medical disclaimer), disclaimer, contacts, and
// copyright. Replaces legacy footer on mobile only.
//
// Note: Figma's copyright currently reads "© 2025 Heros. All right reserved"
// (typo + stale year). We render the cleaner version below. Designer to
// fix in Figma in a future pass.
export const footerV6 = {
  wordmarkSvg: {
    src: "/wlv5/footer-heros-wordmark-v6.svg",
    alt: "Heros",
  },
  centerImage: {
    src: "/wlv5/footer-image-6-v6.png",
    alt: "",
  },
  bottomImage: {
    src: "/wlv5/footer-image-16-v6.png",
    alt: "",
  },
  disclaimer:
    "Compounded medications are not FDA-approved. The FDA does not verify the safety, effectiveness, or quality of compounded medications. Compounded drugs are prepared by state-licensed pharmacies for individual patients pursuant to a valid prescription. Individual results vary.",
  navLinks: [
    {
      label: "Terms of service",
      href: "https://www.heroshealth.com/terms-of-service",
    },
    {
      label: "Privacy policy",
      href: "https://www.heroshealth.com/privacy-policy",
    },
    {
      label: "Medical disclaimer",
      href: "https://www.heroshealth.com/medical-disclaimer",
    },
  ],
  contacts: {
    heading: "Contacts",
    email: "care@heroshealth.com",
  },
  copyright: "© 2026 Heros. All rights reserved.",
} as const;

// ===========================================================================
// COMPOSITE EXPORT
// ===========================================================================
export const wlv5Content = {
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
  mobileSnapshot,
  trustStrip,
  customerSays,
  // V6 sections (mobile-only, deferred items lifted 2026-05-18)
  trustMarquee,
  lovedByThousands,
  midPageImages,
  complianceBadges,
  footerV6,
  seo,
} as const;

export type WLV5Content = typeof wlv5Content;
export default wlv5Content;
