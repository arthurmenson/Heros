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
    bullets: [
      { label: "Same price, every dose. No hidden fees" },
      { label: "100% online + free shipping" },
      { label: "Reduce food cravings" },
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
export const trustStrip = {
  items: [
    {
      icon: {
        src: "/wlv5/us-flag.png",
        alt: "US flag",
        width: 33,
        height: 24,
      },
      heading: "Compounded in the USA",
      subhead: "By state-licensed pharmacies",
    },
    {
      icon: {
        src: "/wlv5/shield.png",
        alt: "Shield",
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
export const sameMolecules: WLV5SameMoleculesProps = {
  headline: "The same molecules behind today's leading GLP-1s",
  wordmark: {
    src: "/wlv5/heros-wordmark.svg",
    alt: "Heros wordmark",
  },
  cta: {
    label: "Start GLP-1 Assessment →",
    href: INTAKE_URL,
  },
};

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
      { src: "/wlv5/payment-klarna.png", alt: "Klarna" },
      { src: "/wlv5/payment-afterpay.png", alt: "Afterpay" },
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
  headline: "Made here. Trusted here.",
  body: "Every Heros prescription is compounded in the United States by licensed pharmacies operating in FDA-registered facilities.",
  networkLabel: "Pharmacy Network",
  networkValue: "Active in 46 States",
  mapImage: {
    src: "/wlv5/madehere-map.png",
    alt: "Map of the United States with Heros pharmacy network markers",
  },
  credentials: [
    {
      icon: { src: "/wlv5/icon-tick-double.svg", alt: "" },
      label: "503A LICENSED",
    },
    {
      icon: { src: "/wlv5/icon-license-draft.svg", alt: "" },
      label: "FDA - REGISTERED",
    },
    {
      icon: { src: "/wlv5/icon-star-square.svg", alt: "" },
      label: "USP <797>",
    },
  ],
  features: [
    "Same active ingredient as Zepbound and Wegovy",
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
// CUSTOMER SAYS — Figma 8200:281 (mobile y=4889)
// 4-card horizontal scroll testimonials across verticals (weight loss,
// hair, ED, diabetes). Sits after Trust Badges, before FAQ.
// ===========================================================================
export const customerSays = {
  heading: "What Customer Says",
  cards: [
    {
      image: {
        src: "/wlv5/testimonial-1.png",
        alt: "Customer who lost weight on Heros GLP-1 program",
      },
      name: "Rebecca F.",
      quote:
        "I was skeptical at first, but after struggling with my weight for years, this program finally worked. The support was amazing and I lost 35 pounds in 4 months!",
    },
    {
      image: {
        src: "/wlv5/testimonial-1.png",
        alt: "Customer who saw hair regrowth with Heros",
      },
      name: "Rebecca F.",
      quote:
        "After trying everything for my hair loss, I was hesitant to try again. But I'm so glad I did - I started seeing new growth in just 8 weeks. It's given me my confidence back.",
    },
    {
      image: {
        src: "/wlv5/testimonial-1.png",
        alt: "Customer who started ED treatment with Heros",
      },
      name: "Rebecca F.",
      quote:
        "I was embarrassed to talk about my ED issues, but the online consultation made it so much easier. The treatment worked quickly and honestly saved my relationship.",
    },
    {
      image: {
        src: "/wlv5/testimonial-1.png",
        alt: "Customer who manages diabetes with Heros",
      },
      name: "Rebecca F.",
      quote:
        "Managing diabetes was overwhelming until I found this program. The personalized approach and ongoing support helped me get my blood sugar under control for the first time in years.",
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
export const medicalTeam: WLV5MedicalTeamProps = {
  heading: "Meet Your Medical Team",
  subhead: "Board-certified doctors with 15+ years of experience",
  doctors: [
    {
      name: "Dr. Amber Patel",
      credentials: "",
      bio: "Board-certified in Internal Medicine. Focused on metabolic health, weight management and long-term cardiometabolic risk reduction. Evidence-based, clear, and no-nonsense.",
      image: {
        src: "/wlv5/dr-amber-patel-figma.png",
        alt: "Dr. Amber Patel, board-certified in Internal Medicine",
      },
      schools: [
        {
          src: "/wlv5/school-einstein.png",
          alt: "Albert Einstein College of Medicine",
        },
        {
          src: "/wlv5/school-miami.png",
          alt: "University of Miami",
        },
      ],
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
export const faq: WLV5FAQProps = {
  heading: "Questions",
  items: [
    {
      question: "What is Heros?",
      answer:
        "Heros is a digital healthcare platform that provides personalized medical treatments and consultations online. We specialize in areas like weight loss, hair regrowth, men's health, skin care, and chronic condition management. Our licensed healthcare providers create customized treatment plans delivered directly to your door with ongoing support.",
    },
    {
      question: "Who are the providers at Heros?",
      answer:
        "All Heros healthcare providers are board-certified physicians and licensed medical professionals in their respective states. Our network includes specialists in weight management, dermatology, men's health, endocrinology, and chronic care management. Every provider is carefully vetted and maintains active medical licenses and certifications.",
    },
    {
      question: "Does Heros require insurance?",
      answer:
        "No, Heros does not require insurance. We operate as a direct-pay service, which allows us to provide transparent pricing and faster access to care. Payment options include credit cards, debit cards, and flexible payment plans. Our goal is to make healthcare accessible regardless of insurance status.",
    },
    {
      question: "What states is Heros available in?",
      answer:
        "Heros is currently available in all 50 U.S. states and Washington, D.C. Our licensed healthcare providers are credentialed in each state where we operate. During the assessment process, we'll verify that our services are available in your location and match you with a provider licensed in your state.",
    },
    {
      question: "Are Heros ingredients sourced in the US?",
      answer:
        "Yes. We work exclusively with licensed U.S. pharmacies. When applicable, products are manufactured by FDA-registered facilities, and prescriptions are dispensed by licensed pharmacies. If a compounded medication is clinically appropriate, it is prepared by a state-licensed pharmacy; compounded drugs are not FDA-approved. We maintain strict quality, safety, and compliance standards.",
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
  seo,
} as const;

export type WLV5Content = typeof wlv5Content;
export default wlv5Content;
