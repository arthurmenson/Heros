import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import styles from "./styles.module.scss";
import { BASE_URL, Token } from "@/var/cms";
import type { GlobalProps, FooterProps, DynamicData, Component } from "@/types";
import FAQSection from "./FAQSection";
import renderComponents from "@/lib/renderComponents";
import { Socials } from "@/components/system/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

interface ComparisonRow {
  feature: string;
  heros: boolean;
  others: boolean;
}

const comparisonData: ComparisonRow[] = [
  { feature: "Clinician-guided care", heros: true, others: false },
  { feature: "Simple online process", heros: true, others: false },
  { feature: "Medication delivered to you", heros: true, others: false },
  { feature: "Ongoing support", heros: true, others: false },
];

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

// Hero Section Component
function HeroSection() {
  return (
    <section className={styles.wlv2__hero}>
      <div className={styles["wlv2__hero-content"]}>
        <h1 className={styles["wlv2__hero-headline"]}>
          Weight Loss{" "}
          <strong className={styles["wlv2__hero-headline-bold-text"]}>
            That Actually Works
          </strong>
        </h1>

        <div className={styles["wlv2__hero-subtext"]}>
          See why millions of Americans are losing weight with clinician-guided
          GLP-1s
        </div>

        <div className={styles["wlv2__hero-price-container"]}>
          <div className={styles["wlv2__hero-price"]}>
            Starting at{" "}
            <span className={styles["wlv2__hero-price-number"]}>$119</span>/mo
          </div>
          <div className={styles["wlv2__hero-payment-providers"]}>
            <Image src="/wlv2-klarna.svg" width={28} height={28} alt="Klarna" />
            <Image
              src="/wlv2-afterpay.svg"
              width={28}
              height={28}
              alt="Afterpay"
            />
            <span className={styles["wlv2__hero-payment-tag"]}>
              FSA/HSA Eligible
            </span>
          </div>
        </div>

        <ul className={styles["wlv2__checklist"]}>
          <li className={styles["wlv2__checklist-item"]}>
            <Image
              className={styles["wlv2__checklist-icon"]}
              src="/wlv2-checkmark-1.svg"
              width={24}
              height={24}
              alt="checkmark icon"
              priority
            />
            Doctor-guided treatment
          </li>
          <li className={styles["wlv2__checklist-item"]}>
            <Image
              className={styles["wlv2__checklist-icon"]}
              src="/wlv2-checkmark-1.svg"
              width={24}
              height={24}
              alt="checkmark icon"
              priority
            />
            100% online process
          </li>
          <li className={styles["wlv2__checklist-item"]}>
            <Image
              className={styles["wlv2__checklist-icon"]}
              src="/wlv2-checkmark-1.svg"
              width={24}
              height={24}
              alt="checkmark icon"
              priority
            />
            Reduce cravings
          </li>
          <li className={styles["wlv2__checklist-item"]}>
            <Image
              className={styles["wlv2__checklist-icon"]}
              src="/wlv2-checkmark-1.svg"
              width={24}
              height={24}
              alt="checkmark icon"
              priority
            />
            Feel full longer
          </li>
        </ul>

        <Link
          className={styles["wlv2__hero-cta"]}
          href="https://patient.heroshealth.com/intake/wm-v2vmuo"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Started
        </Link>
      </div>

      <div className={styles["wlv2__hero-image"]}>
        <Image
          src="/wlv2-hero.png"
          alt="Heros GLP-1 Product"
          width={400}
          height={400}
          priority
        />
      </div>
    </section>
  );
}

// Process Section Component
function ProcessSection() {
  const steps = [
    {
      icon: "/wlv2-step-1.svg",
      title: "Complete your assessment",
      description: "Answer a few questions about your health and goals.",
    },
    {
      icon: "/wlv2-step-2.svg",
      title: "Medical review",
      description:
        "A licensed clinician reviews your information and determines eligibility.",
    },
    {
      icon: "/wlv2-step-3.svg",
      title: "Begin treatment",
      description:
        "If approved, your medication is shipped directly to your door. The whole process is done 100% online.",
    },
  ];

  return (
    <section className={styles["wlv2__process"]}>
      <div className={styles["wlv2__process-content-container"]}>
        <h2 className={styles["wlv2__process-heading"]}>
          Heros Simple 3-Step Process
        </h2>

        <div className={styles["wlv2__process-content"]}>
          <div className={styles["wlv2__process-steps"]}>
            {steps.map((step) => (
              <div key={step.icon} className={styles["wlv2__process-step"]}>
                <div className={styles["wlv2__process-step-icon-container"]}>
                  <div className={styles["wlv2__process-step-icon-content"]}>
                    <Image
                      src={step.icon}
                      alt={step.title}
                      width={30}
                      height={30}
                    />
                  </div>
                </div>
                <div className={styles["wlv2__process-step-content"]}>
                  <div className={styles["wlv2__process-step-title"]}>
                    {step.title}
                  </div>
                  <div className={styles["wlv2__process-step-description"]}>
                    {step.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Link
          className={styles["wlv2__process-cta"]}
          href="https://patient.heroshealth.com/intake/wm-v2vmuo"
          target="_blank"
          rel="noopener noreferrer"
        >
          Start Assessment
        </Link>
      </div>

      <div className={styles["wlv2__process-image"]}>
        <Image
          src="/wlv2-steps.jpg"
          alt="Woman holding Heros GLP-1 vial"
          width={600}
          height={810}
        />
      </div>
    </section>
  );
}

// GLP-1 Benefits Section Component
function GLP1Section() {
  const benefits = [
    {
      title: "Reduces food cravings",
    },
    {
      title: "Helps feel full longer",
    },
    {
      title: "Helps control appetite",
    },
    {
      title: "Improves blood sugar response",
    },
  ];

  return (
    <section className={styles["wlv2__glp1"]}>
      <div className={styles["wlv2__glp1-header"]}>
        <h2 className={styles["wlv2__glp1-heading"]}>
          Why GLP-1 Helps With Weight Loss
        </h2>
        <div className={styles["wlv2__glp1-description"]}>
          GLP-1 medications work by targeting several factors involved in weight
          gain.
        </div>
      </div>

      <div className={styles["wlv2__glp1-content"]}>
        <div className={styles["wlv2__glp1-image"]}>
          <Image
            src="/wlv2-glp1.png"
            alt="Hand holding Heros GLP-1 medication"
            width={500}
            height={720}
          />
          <div className={styles["wlv2__glp1-outline"]}>
            Many patients report consistent weight loss when used under medical
            supervision.
          </div>
          <div className={styles["wlv2__glp1-callouts"]}>
            {benefits.map((benefit, idx) => (
              <div key={idx} className={styles["wlv2__glp1-callout"]}>
                <div className={styles["wlv2__glp1-callout-icon-container"]}>
                  <svg
                    className={styles["wlv2__glp1-callout-point"]}
                    width="30"
                    height="30"
                    viewBox="0 0 30 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      width="23.8359"
                      height="23.8359"
                      rx="11.9179"
                      transform="matrix(-0.255781 -0.966735 -0.966735 0.255781 29.1397 23.043)"
                      fill="#32231D"
                    />
                    <circle
                      cx="7.44871"
                      cy="7.44871"
                      r="7.44871"
                      transform="matrix(-0.255781 -0.966735 -0.966735 0.255781 23.676 19.8655)"
                      fill="url(#paint0_linear_630_174)"
                    />
                    <circle
                      cx="7.44871"
                      cy="7.44871"
                      r="7.44871"
                      transform="matrix(-0.255781 -0.966735 -0.966735 0.255781 23.676 19.8655)"
                      fill="url(#paint1_linear_630_174)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_630_174"
                        x1="7.44871"
                        y1="0"
                        x2="7.44871"
                        y2="14.8974"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#FFF7DA" />
                        <stop offset="1" stopColor="#FFFBEE" />
                      </linearGradient>
                      <linearGradient
                        id="paint1_linear_630_174"
                        x1="7.44871"
                        y1="0"
                        x2="7.44871"
                        y2="14.8974"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#FFF9EF" />
                        <stop offset="0.822115" stopColor="#EDD9B7" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <svg
                    className={styles["wlv2__glp1-callout-line"]}
                    xmlns="http://www.w3.org/2000/svg"
                    width="88"
                    height="55"
                    viewBox="0 0 88 55"
                    fill="none"
                  >
                    <path
                      d="M87.0241 53.5552C72.3506 16.7165 50.4541 -11.5979 0.745075 6.20763"
                      stroke="#AD8D71"
                      strokeWidth="1.48974"
                      strokeLinecap="round"
                      strokeDasharray="4.47 4.47"
                    />
                  </svg>
                </div>
                <div className={styles["wlv2__glp1-callout-text"]}>
                  {benefit.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Comparison Section Component
function ComparisonSection() {
  return (
    <section className={styles["wlv2__comparison"]}>
      <h2 className={styles["wlv2__comparison-heading"]}>
        What Makes Heros Different
      </h2>

      <div className={styles["wlv2__comparison-container"]}>
        <div className={styles["wlv2__comparison-col-headers"]}>
          <div />
          <div className={styles["wlv2__comparison-col-header"]}>
            <Image
              src="/white_heros.svg"
              alt="Heros"
              width={65}
              height={37}
            />
          </div>
          <div className={styles["wlv2__comparison-col-header"]}>
            Others
          </div>
        </div>

        <div className={styles["wlv2__comparison-table"]}>
          {comparisonData.map((row, idx) => (
            <div key={idx} className={styles["wlv2__comparison-row"]}>
              <div className={styles["wlv2__comparison-cell"]}>{row.feature}</div>
              <div className={styles["wlv2__comparison-cell"]}>
                {row.heros ? (
                  <span className={styles["wlv2__comparison-icon"]}>
                    <Image
                      src="/wlv2-checkmark-2.svg"
                      width={32}
                      height={32}
                      alt="checkmark"
                    />
                  </span>
                ) : (
                  <span className={styles["wlv2__comparison-icon"]}>
                    <Image
                      src="/wlv2-x.svg"
                      width={32}
                      height={32}
                      alt="x"
                    />
                  </span>
                )}
              </div>
              <div className={styles["wlv2__comparison-cell"]}>
                {row.others ? (
                  <span className={styles["wlv2__comparison-icon"]}>
                    <Image
                      src="/wlv2-checkmark-2.svg"
                      width={32}
                      height={32}
                      alt="checkmark"
                    />
                  </span>
                ) : (
                  <span className={styles["wlv2__comparison-icon"]}>
                    <Image
                      src="/wlv2-x.svg"
                      width={32}
                      height={32}
                      alt="x"
                    />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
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
  const globalRes = await fetch(`${BASE_URL}/api/global`, {
    method: "GET",
    headers: { Authorization: `Bearer ${Token}` },
    cache: "force-cache",
    next: { revalidate: 3600 },
  });
  const { data: globalData }: GlobalProps = await globalRes.json();

  const homeRes = await fetch(`${BASE_URL}/api/home`, {
    method: "GET",
    headers: { Authorization: `Bearer ${Token}` },
    cache: "force-cache",
    next: { revalidate: 3600 },
  });
  const { data: homeData }: DynamicData = await homeRes.json();
  const medicalTeamBlock = homeData.blocks.filter(
    (block: Component) => block.__component === "block.medical-team"
  );

  return (
    <div className={`${styles.wlv2} ${plusJakartaSans.variable}`}>
      <WLV2Header />
      <HeroSection />
      <ProcessSection />
      <GLP1Section />
      <ComparisonSection />
      <FAQSection />
      <div className={styles["wlv2__medical-team"]}>
        {renderComponents(medicalTeamBlock)}
      </div>
      <WLV2Footer footer={globalData.footer} />
    </div>
  );
}
