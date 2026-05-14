import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import type { Metadata } from "next";
import styles from "../weight-loss-v2/styles.module.scss";
import wlv4Styles from "../weight-loss-v4/styles.module.scss";
import { BASE_URL, Token } from "@/var/cms";
import type { DynamicData } from "@/types";
import renderComponents from "@/lib/renderComponents";
import Link from "next/link";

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
              <Link href="/terms-and-conditions" className={wlv4Styles['wlv4__footer-link']}>
                Returns & Refunds
              </Link>
              <Link href="/frequently-asked-questions" className={wlv4Styles['wlv4__footer-link']}>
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

  try {
    const res = await fetch(`${BASE_URL}/api/weight-loss-v4`, {
      method: "GET",
      headers,
      cache: "force-cache",
      next: { revalidate: 3600 },
    });
    if (!res.ok) return {};
    const { data } : DynamicData = await res.json();
    const seo = data.seo;
    if (!seo) return {};
    return {
      title: seo.metaTitle || undefined,
      description: seo.metaDescription || undefined,
      openGraph: {
        title: seo.metaTitle,
        description: seo.metaDescription,
      },
    };
  } catch (e) {
    console.log(e);
    return {};
  }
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

  return (
    <div className={`${styles.wlv2} ${plusJakartaSans.variable}`}>
      <WLV3Header />
      <div className="mx-auto max-w-7xl w-full px-4 md:px-6 lg:px-8">
        {renderComponents(pageData.blocks)}
      </div>
      <FooterWLV4 />
    </div>
  );
}
