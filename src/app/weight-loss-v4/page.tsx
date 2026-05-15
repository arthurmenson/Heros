import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import type { Metadata } from "next";
import styles from "../weight-loss-v2/styles.module.scss";
import wlv4Styles from "../weight-loss-v4/styles.module.scss";
import { BASE_URL, Token } from "@/var/cms";
import type { DynamicData } from "@/types";
import renderComponents from "@/lib/renderComponents";
import Link from "next/link";
import {
  generateBreadcrumbStructuredData,
  generateFAQStructuredData,
  StructuredData,
} from "@/lib/seo";

const CANONICAL_URL = "https://heroshealth.com/weight-loss-v4";
const FALLBACK_TITLE =
  "Lose Weight With Prescription GLP-1s From $149 | HerosHealth";
const FALLBACK_DESCRIPTION =
  "Start GLP-1 weight loss from $149 your first month. Doctor-prescribed compounded semaglutide and tirzepatide from U.S.-licensed pharmacies. Cancel anytime.";
const DEFAULT_OG_IMAGE =
  "https://cdn.prod.website-files.com/682f5a8cf58ac9034f80ba80/690efb47328a3e0af978004d_New%20Project%20(15).png";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

// Header Component
function WLV3Header() {
  return (
    <header className={styles.wlv2__header}>
      <div className={styles["wlv2__header-logo"]}>
        <Image
          src="/wlv2-logo-header.svg"
          alt="Heros Logo"
          width={100}
          height={40}
          priority
        />
      </div>
    </header>
  );
}

function FooterWLV4() {
  return (
    <footer className={wlv4Styles['wlv4__footer']}>
      <div className={wlv4Styles['wlv4__footer-contents']}>
        <div className={wlv4Styles['wlv4__footer-main-container']}>
          <div className={wlv4Styles['wlv4__footer-logos']}>
            <a
              className={wlv4Styles['wlv4__footer-legitscript']}
              href="https://www.legitscript.com/websItes/?checker%20keywords=heroshealth.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/certificate.svg"
                alt="LegitScript"
                width={100}
                height={108}
                loading="lazy"
              />
            </a>
            <Image
              className={wlv4Styles['wlv4__footer-usa']}
              src="/made-in-usa.png"
              alt="Made in USA"
              width={142}
              height={140}
              loading="lazy"
            />
          </div>
          <div className={wlv4Styles['wlv4__footer-content']}>
            Compounded medications are not FDA-approved. The FDA does not verify the safety, effectiveness, or quality of compounded medications. Compounded drugs are prepared by state-licensed pharmacies for individual patients pursuant to a valid prescription. Individual results vary.
          </div>
        </div>
        <div className={wlv4Styles['wlv4__footer-links-container']}>
          <div className={wlv4Styles['wlv4__footer-links-section']}>
            <span className={wlv4Styles['wlv4__footer-links-section-title']}>
              Support
            </span>
            <div className={wlv4Styles['wlv4__footer-links']}>
              <Link href="/contact" className={wlv4Styles['wlv4__footer-link']}>
                Contact Us
              </Link>
              <Link href="/terms-of-service" className={wlv4Styles['wlv4__footer-link']}>
                Returns & Refunds
              </Link>
              <Link href="/faq" className={wlv4Styles['wlv4__footer-link']}>
                FAQ
              </Link>
            </div>
          </div>
          <div className={wlv4Styles['wlv4__footer-links-section']}>
            <span className={wlv4Styles['wlv4__footer-links-section-title']}>
              Contacts
            </span>
            <div className={wlv4Styles['wlv4__footer-links']}>
              <Link href="mailto:info@heroshealth.com" className={wlv4Styles['wlv4__footer-link']}>
                Info@heroshealth.com
              </Link>
              <div className={wlv4Styles['wlv4__footer-socials']}>
                <Link
                  className={wlv4Styles['wlv4__footer-social-link']}
                  href="https://www.tiktok.com/@1heroshealth"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/social_tiktok.svg"
                    alt="TikTok"
                    width={20}
                    height={20}
                  />
                </Link>
                <Link
                  className={wlv4Styles['wlv4__footer-social-link']}
                  href="https://www.instagram.com/1heroshealth"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/social_ig.svg"
                    alt="Instagram"
                    width={20}
                    height={20}
                  />
                </Link>
                <Link
                  className={wlv4Styles['wlv4__footer-social-link']}
                  href="https://x.com/1heroshealth"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/social_x.svg"
                    alt="X"
                    width={20}
                    height={20}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={wlv4Styles['wlv4__footer-copyright']}>
        © 2026 Heros. All rights reserved
      </div>
      <Image
        className={wlv4Styles['wlv4__footer-logo']}
        src="/wlv4_footer-logo.svg"
        alt="Heros Logo"
        width={100}
        height={50}
      />
    </footer>
  )
}

// Main Page Component
export async function generateMetadata(): Promise<Metadata> {
  const headers = {
    Authorization: `Bearer ${Token}`,
  };

  let seoTitle = FALLBACK_TITLE;
  let seoDescription = FALLBACK_DESCRIPTION;

  try {
    const res = await fetch(`${BASE_URL}/api/weight-loss-v4`, {
      method: "GET",
      headers,
      cache: "force-cache",
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const { data }: DynamicData = await res.json();
      if (data?.seo?.metaTitle) seoTitle = data.seo.metaTitle;
      if (data?.seo?.metaDescription) seoDescription = data.seo.metaDescription;
    }
  } catch (e) {
    console.log(e);
  }

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: CANONICAL_URL,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      title: seoTitle,
      description: seoDescription,
      url: CANONICAL_URL,
      siteName: "Heros Health",
      locale: "en_US",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Heros Health — Prescription GLP-1 weight loss",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [DEFAULT_OG_IMAGE],
      creator: "@heroshhealth",
      site: "@heroshhealth",
    },
  };
}

export default async function WLV3Page() {
  const headers = {
    Authorization: `Bearer ${Token}`,
  };

  const [pageRes] = await Promise.all([
    fetch(`${BASE_URL}/api/weight-loss-v4`, {
      method: "GET",
      headers,
      cache: "force-cache",
      next: { revalidate: 3600 },
    })
  ]);

  const { data: pageData }: DynamicData = await pageRes.json();

  // Build JSON-LD structured data for SEO rich snippets
  const breadcrumb = generateBreadcrumbStructuredData([
    { name: "Home", url: "https://heroshealth.com/" },
    { name: "GLP-1 Weight Loss", url: CANONICAL_URL },
  ]);

  const faqBlock = pageData.blocks.find(
    (b) => b.__component === "block.faqs"
  ) as { faqs?: { title?: string; content?: string }[] } | undefined;

  const structuredData: object[] = [breadcrumb];
  if (faqBlock?.faqs?.length) {
    const validFaqs = faqBlock.faqs
      .filter((f) => f.title && f.content)
      .map((f) => ({ question: f.title as string, answer: f.content as string }));
    if (validFaqs.length > 0) {
      structuredData.push(generateFAQStructuredData(validFaqs));
    }
  }

  return (
    <div className={`${styles.wlv2} ${plusJakartaSans.variable}`}>
      <StructuredData data={structuredData} />
      <WLV3Header />
      <div className="mx-auto max-w-7xl w-full px-4 md:px-6 lg:px-8">
        {renderComponents(pageData.blocks)}
      </div>
      <FooterWLV4 />
    </div>
  );
}
