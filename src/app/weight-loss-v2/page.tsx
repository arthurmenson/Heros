"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import styles from "./styles.module.scss";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "How do GLP-1 medications work?",
    answer:
      "They mimic natural hormones that regulate appetite and blood sugar, helping you eat less and feel fuller longer.",
  },
  {
    id: 2,
    question: "Do I need insurance?",
    answer:
      "No, you don't need insurance to use Heros. We offer flexible pricing options and can work with or without insurance coverage. Our clinicians will help you find the most cost-effective option for your situation.",
  },
  {
    id: 3,
    question: "How long does it take to get started?",
    answer:
      "Most patients can get started within 5-7 business days. After completing your assessment and passing our medical review, your medication will be shipped directly to your door. Our clinicians prioritize quick turnarounds so you can begin your treatment as soon as possible.",
  },
  {
    id: 4,
    question: "Is this safe?",
    answer:
      "Yes, GLP-1 medications are FDA-approved and have been safely used for diabetes treatment for years. At Heros, all medications are prescribed by licensed clinicians who review your medical history and monitor your progress throughout treatment.",
  },
];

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
      <button className={styles["wlv2__header-cta"]}>Get Started</button>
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
            <span className={styles["wlv2__hero-price-number"]}>$199</span>/mo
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

        <Link className={styles["wlv2__hero-cta"]} href="/">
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

        <Link className={styles["wlv2__process-cta"]} href="/">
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
        <Image
          className={styles["wlv2__glp1-content-background"]}
          src="/wlv2-bg-product.svg"
          alt=""
          width={1340}
          height={720}
        />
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

// FAQ Section Component
function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className={styles["wlv2__faq"]}>
      <div className={styles["wlv2__faq-left"]}>
        <h2 className={styles["wlv2__faq-heading"]}>
          Frequently Asked Questions
        </h2>
        <Link className={styles["wlv2__faq-cta"]} href="/">
          Start Your Weight Loss Journey Today
        </Link>
      </div>

      <div className={styles["wlv2__faq-list"]}>
        {faqItems.map((item, index) => (
          <div key={item.id} className={styles["wlv2__faq-item-wrapper"]}>
            <div
              className={`${styles["wlv2__faq-item"]} ${
                openId === item.id ? styles["wlv2__faq-item--open"] : ""
              }`}
            >
              <button
                className={styles["wlv2__faq-question"]}
                onClick={() => toggleFAQ(item.id)}
              >
                {item.question}
                <motion.span
                  className={styles["wlv2__faq-toggle"]}
                  animate={{ rotate: openId === item.id ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <ChevronDown size={20} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className={styles["wlv2__faq-answer"]}>{item.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {index < faqItems.length - 1 && (
              <div className={styles["wlv2__faq-divider"]} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// Footer Component
function WLV2Footer() {
  return (
    <footer className={styles["wlv2__footer"]}>
      <div className={styles["wlv2__footer-content"]}>
        <div className={styles["wlv2__footer-logo"]}>
          <Image
            src="/wlv2-footer-logo.svg"
            alt="Heros Logo"
            width={120}
            height={50}
          />
        </div>

        <p className={styles["wlv2__footer-tagline"]}>
          Heros provides personalized, clinician-guided GLP-1 medications for
          sustainable weight loss. All treatments are prescribed by licensed
          medical professionals and monitored throughout your journey.
        </p>

        <div className={styles["wlv2__footer-links"]}>
          <a href="#" className={styles["wlv2__footer-link"]}>
            Shipping Policy
          </a>
          <span className={styles["wlv2__footer-divider"]}></span>
          <a href="#" className={styles["wlv2__footer-link"]}>
            SMS Privacy Policy
          </a>
          <span className={styles["wlv2__footer-divider"]}></span>
          <a href="#" className={styles["wlv2__footer-link"]}>
            HIPAA Privacy Policy
          </a>
          <span className={styles["wlv2__footer-divider"]}></span>
          <a href="#" className={styles["wlv2__footer-link"]}>
            Privacy Policy
          </a>
          <span className={styles["wlv2__footer-divider"]}></span>
          <a href="#" className={styles["wlv2__footer-link"]}>
            Terms & Conditions
          </a>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function WLV2Page() {
  return (
    <div className={`${styles.wlv2} ${plusJakartaSans.variable}`}>
      <WLV2Header />
      <HeroSection />
      <ProcessSection />
      <GLP1Section />
      <ComparisonSection />
      <FAQSection />
      <WLV2Footer />
    </div>
  );
}
