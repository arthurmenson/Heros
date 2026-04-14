import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import styles from "./styles.module.scss";
import { BASE_URL, Token } from "@/var/cms";
import type { GlobalProps, DynamicData, Component, FooterProps } from "@/types";
import renderComponents from "@/lib/renderComponents";
import { Socials } from "@/components/system/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

// Header Component
function WLV2Header() {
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

// Footer Component
function WLV2Footer({ footer }: { footer: FooterProps }) {
  return (
    <footer className={styles["wlv2__footer"]}>
      <div className={styles["wlv2__footer-watermark"]} aria-hidden="true">
        <Image
          src="/heros-footer.svg"
          alt=""
          width={1089}
          height={614}
        />
      </div>

      <div className={styles["wlv2__footer-separator"]} />

      <div className={styles["wlv2__footer-content"]}>
        <nav className={styles["wlv2__footer-nav"]}>
          {footer.Links.flatMap((section, sectionIndex) => (
            <div key={sectionIndex} className={styles["wlv2__footer-section"]}>
              <span className={styles["wlv2__footer-section-title"]}>
                {section.title}
              </span>
              <div className={styles["wlv2__footer-section-links"]}>
                {section.items.map((link, idx) => (
                  <a key={idx} href={link.href ?? "#"} className={styles["wlv2__footer-link"]}>
                    {link.text}
                  </a>
                ))}
              </div>
              {section.title === "Contacts" && (
                <Socials media={footer.Medias} />
              )}
            </div>
          ))}
        </nav>

        <Link
          href="https://www.legitscript.com/websItes/?checker%20keywords=heroshealth.com"
          target="_blank"
          rel="noopener noreferrer"
          className={styles["wlv2__footer-certificate"]}
        >
          <Image
            src="/certificate.svg"
            width={70}
            height={70}
            alt="certified"
          />
        </Link>
      </div>
    </footer>
  );
}

// Main Page Component
export default async function WLV2Page() {
  const headers = {
    Authorization: `Bearer ${Token}`,
  };

  const [globalRes, pageRes, homeRes] = await Promise.all([
    fetch(`${BASE_URL}/api/global`, {
      method: "GET",
      headers,
      cache: "force-cache",
      next: { revalidate: 3600 },
    }),
    fetch(`${BASE_URL}/api/weight-loss-v2`, {
      method: "GET",
      headers,
      cache: "force-cache",
      next: { revalidate: 3600 },
    }),
    fetch(`${BASE_URL}/api/home`, {
      method: "GET",
      headers: { Authorization: `Bearer ${Token}` },
      cache: "force-cache",
      next: { revalidate: 3600 },
    })
  ]);

  const { data: globalData }: GlobalProps = await globalRes.json();
  const { data: pageData }: DynamicData = await pageRes.json();
  const { data: homeData }: DynamicData = await homeRes.json();
  const medicalTeamBlock = homeData.blocks.filter(
    (block: Component) => block.__component === "block.medical-team"
  );

  const legalSection = globalData.footer.Links.find(
    (section) => section.title === "Legal"
  );

  return (
    <div className={`${styles.wlv2} ${plusJakartaSans.variable}`}>
      <WLV2Header />
      {renderComponents(pageData.blocks)}
      <div className={styles["wlv2__medical-team"]}>
        {renderComponents(medicalTeamBlock)}
      </div>
      <WLV2Footer footer={globalData.footer} />
    </div>
  );
}
