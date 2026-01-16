"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge, ButtonLink, Feature, Image as ImageType } from "@/types";
import { StrapiImage, getStrapiMedia } from "@/components/system/StrapiImage";
import { scaleIn, headerContainer, headerItem } from "@/lib/motions";
import { useEffect, useState } from "react";

export interface SectionContentProps {
  badge?: Badge;
  title: string;
  mobileTitle?: string;
  description?: string;
  quote?: {
    content: string;
    author: string;
  };
  features?: Feature[];
  buttons?: ButtonLink[];
  reviews?: string;
  stats?: string;
  disclaimer?: string;
  boxShadow: boolean;
  hideMobile: boolean;
  hideDesktop: boolean;
  variant: "primary" | "secondary";
  mobileImage?: ImageType;
  desktopImage?: ImageType;
  buttonPretitle?: string;
  limitedText?: string;
  video?: ImageType;
}

// Updated fetchStats to create a mock stat if it doesn't exist
const fetchStats = async (title: string) => {
  const res = await fetch("/mockStats.json");
  const data = await res.json();

  const now = new Date();
  const oneDay = 24 * 60 * 60 * 1000;

  let stat = data.find((stat: { title: string; lastUpdated: string }) => {
    const lastUpdated = new Date(stat.lastUpdated);
    return stat.title === title && now.getTime() - lastUpdated.getTime() <= oneDay;
  });

  if (!stat) {
    // Create or regenerate a mock stat with a random number between 60-300
    stat = {
      title,
      number: Math.floor(Math.random() * (300 - 60 + 1)) + 60,
      lastUpdated: now.toISOString(),
    };

    // Update the mockStats.json file via API
    const response = await fetch("/api/updateStats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(stat),
    });
    const result = await response.json();
    console.log("Stats updated:", result);
  }

  return stat;
};

export default function SectionContent({
  badge,
  title,
  mobileTitle,
  description,
  quote,
  features,
  buttons,
  reviews,
  stats,
  disclaimer,
  boxShadow,
  hideMobile,
  hideDesktop,
  variant,
  mobileImage,
  desktopImage,
  buttonPretitle,
  limitedText,
  video,
}: SectionContentProps) {
  const [mockStat, setMockStat] = useState<{
    title: string;
    number: number;
  } | null>(null);

  useEffect(() => {
    if (title && stats) {
      fetchStats(title).then((data) => setMockStat(data));
    }
  }, [title, stats]);

  return (
    <div className="mt-20 mb-10">
      {/* ====================== MOBILE ====================== */}
      {!hideMobile && (
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col md:hidden w-full px-2"
        >
          {/* Heading + desc */}
          <motion.div
            variants={headerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h2
              className="text-2xl font-semibold leading-tight text-center"
              variants={headerItem}
              dangerouslySetInnerHTML={{
                __html: mobileTitle ? mobileTitle : title,
              }}
            ></motion.h2>
          </motion.div>
          {/* VIDEO OR IMAGE */}
          {video?.url ? (
            <video
              src={getStrapiMedia(video.url) || ""}
              autoPlay
              muted
              loop
              playsInline
              className="w-full max-w-[400px] h-auto mx-auto mt-5 rounded-lg"
            />
          ) : (
            <StrapiImage
              url={
                mobileImage && mobileImage.url
                  ? mobileImage.url
                  : desktopImage && desktopImage.url
                  ? desktopImage.url
                  : ""
              }
              alternativeText={title}
              className="w-full max-w-[400px] h-auto mx-auto mt-5 rounded-lg"
            />
          )}

          {/* Animated container */}
          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.15 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className={`w-full mt-5 border-t-gray-800 rounded-2xl ${
              boxShadow ? "shadow-lg p-3" : ""
            }`}
          >
            {/* Bullets */}
            {features && features.length > 0 && (
              <ul className="mt-6 space-y-3">
                {features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-sm opacity-90"
                  >
                    {feature.icon && (
                      <StrapiImage
                        url={feature.icon.url}
                        alternativeText={feature.text}
                      />
                    )}
                    {feature.text}
                  </li>
                ))}
              </ul>
            )}

            {/* Buttons */}
            {buttonPretitle && (
              <span className="text-xs text-black">{buttonPretitle}</span>
            )}
            {buttons && buttons.length > 0 && (
              <div className="mt-5">
                {buttonPretitle && (
                  <div className="text-xs text-black mb-3">
                    {buttonPretitle}
                  </div>
                )}
                <div className="flex flex-col gap-3 w-full">
                  {buttons.map((button, index) => {
                    let className = "";
                    switch (button.variant) {
                      case "primary":
                        className =
                          "w-full flex justify-center items-center gap-2 bg-black font-bold text-white text-sm px-4 py-3 rounded-full";
                        break;
                      case "secondary":
                        className =
                          "flex items-center gap-2 font-bold text-white text-xs md:text-sm px-4 py-2 rounded-full hover:bg-[#e6b591] hover:-translate-y-0.5 transition-colors duration-200 bg-[#70978F]";
                        break;
                      case "tertiary":
                        className =
                          "flex w-full justify-center items-center text-black text-sm px-4 py-3 font-bold opacity-60 rounded-full outline";
                        break;
                    }
                    if (!button.href) {
                      return (
                        <span
                          key={index}
                          className={className.concat(
                            " cursor-not-allowed opacity-50"
                          )}
                        >
                          {button.text}
                        </span>
                      );
                    }
                    return (
                      <Link
                        key={index}
                        href={button.href}
                        target={button.target || "_blank"}
                        className={className}
                      >
                        {button.text}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
            {limitedText && (
              <div className="text-xs text-[#DC2626] font-semibold mt-3">
                {limitedText}
              </div>
            )}

            {/* Social Proof */}
            {reviews && (
              <div className="flex flex-wrap gap-3 mt-5">
                <span className="inline-flex justify-center items-center gap-2 text-xs rounded-md">
                  <Image src="/star.svg" alt="star" width={70} height={70} />
                  <span className="opacity-80">{reviews}</span>
                </span>
              </div>
            )}
            {mockStat && mockStat.number && stats && (
              <div className="flex flex-wrap gap-3 mt-5">
                <span className="inline-flex justify-center items-center gap-2 text-xs rounded-md">
                  <span className="inline-block bg-[#E6B591] w-2 h-2 rounded-full"></span>
                  <span className="opacity-80">{`${mockStat.number} ${stats}`}</span>
                </span>
              </div>
            )}

            {disclaimer && (
              <div className="text-xs opacity-60 mt-2">{disclaimer}</div>
            )}
          </motion.div>
        </motion.div>
      )}

      {/* ====================== DESKTOP ====================== */}
      {!hideDesktop && (
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className={`hidden md:flex items-start justify-between gap-10 lg:gap-20 rounded-3xl ${
            boxShadow ? "shadow-md p-10 border-t" : ""
          } ${variant === "secondary" ? "flex-row-reverse" : ""}`}
        >
          <div className="flex-1 max-w-[550px]">
            <motion.div
              variants={headerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {badge && (
                <motion.span
                  className="inline-flex justify-center items-center gap-2 text-xs font-bold p-3 rounded-md"
                  style={{ color: badge.color, backgroundColor: badge.bgColor }}
                  variants={headerItem}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full"
                    style={{ backgroundColor: badge.color }}
                  ></span>
                  {badge.text}
                </motion.span>
              )}

              {title && (
                <motion.h2
                  className="mt-5 leading-[1.2] text-3xl xl:text-5xl font-semibold"
                  variants={headerItem}
                  dangerouslySetInnerHTML={{ __html: title }}
                ></motion.h2>
              )}

              <motion.p
                className="text-normal font-medium mt-5 opacity-60"
                variants={headerItem}
              >
                {description}
              </motion.p>
            </motion.div>

            {/* Animated rows */}
            <motion.div
              variants={{ show: { transition: { staggerChildren: 0.2 } } }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              {features && (
                <ul className="mt-5 space-y-3">
                  {features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 opacity-90 font-semibold"
                    >
                      {feature.icon && (
                        <StrapiImage
                          url={feature.icon.url}
                          alternativeText={feature.text}
                        />
                      )}
                      {feature.text}
                    </li>
                  ))}
                </ul>
              )}

              {quote && (
                <p className="text-normal p-4 rounded-xl border-l-4 border-[#70978F] font-sm mt-7 opacity-80 bg-[#70978F1A]">
                  <span className="italic text-gray-700 font-medium">
                    {quote.content}
                  </span>
                  <span className="block mt-4 font-xs text-gray-500 font-bold">
                    {quote.author}
                  </span>
                </p>
              )}

              {/* Buttons */}
              {buttons && buttons.length && (
                <div className="mt-5">
                  {buttonPretitle && (
                    <div className="text-xs text-black mb-3">
                      {buttonPretitle}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-3">
                    {buttons.map((button, index) => {
                      let className = "";
                      let hovers = "";
                      let innerClassname = "";
                      switch (button.variant) {
                        case "primary":
                          className =
                            "flex items-center gap-2 text-xs md:text-sm bg-black font-bold text-white text-sm px-4 py-3 rounded-full transition-colors duration-325";
                          hovers = "hover:bg-[#E6B591]";
                          break;
                        case "secondary":
                          className =
                            "flex items-center gap-2 font-bold text-white text-xs md:text-sm px-4 py-2 rounded-full border-2 border-[#70978F] transition-colors duration-325 bg-[#70978F]";
                          hovers = "hover:bg-white hover:text-[#70978F]";
                          break;
                        case "tertiary":
                          className =
                            "flex items-center gap-2 text-black text-xs md:text-sm px-0.5 py-0.5 rounded-full transition-transform duration-325 bg-linear-to-b from-[#FDD4A3] via-[#FB6FEC] via-[#FB6FEC] via-[#90DCF7] via-[#90DCF7] to-[#C7E9AB]";
                          hovers = "hover:-translate-y-0.5";
                          innerClassname =
                            "bg-white rounded-full px-6 py-2 flex items-center justify-center";
                          break;
                        case "quaternary":
                          // The opposite of secondary
                          className =
                            "flex items-center gap-2 font-bold text-[#70978F] text-xs md:text-sm px-4 py-2 rounded-full border-2 border-[#70978F] transition-colors duration-325 bg-white";
                          hovers = "hover:bg-[#70978F] hover:text-white";
                          break;
                      }
                      if (!button.href) {
                        return (
                          <span
                            key={index}
                            className={className.concat(
                              " cursor-not-allowed opacity-50"
                            )}
                          >
                            {button.text}
                          </span>
                        );
                      }
                      return (
                        <Link
                          key={index}
                          href={button.href}
                          target={button.target || "_blank"}
                          className={className.concat(" ", hovers)}
                        >
                          <span className={innerClassname}>{button.text}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
              {limitedText && (
                <div className="text-xs text-[#DC2626] font-semibold mt-3">
                  {limitedText}
                </div>
              )}

              <div className="flex flex-wrap gap-3 mt-5">
                {reviews && (
                  <div className="flex flex-wrap gap-3 mt-5">
                    <span className="inline-flex justify-center items-center gap-2 text-xs rounded-md">
                      <Image
                        src="/star.svg"
                        alt="star"
                        width={70}
                        height={70}
                      />
                      <span className="opacity-80">{reviews}</span>
                    </span>
                  </div>
                )}
                {mockStat && mockStat.number && stats && (
                  <div className="flex flex-wrap gap-3 mt-5">
                    <span className="inline-flex justify-center items-center gap-2 text-xs rounded-md">
                      <span className="inline-block bg-[#E6B591] w-2 h-2 rounded-full"></span>
                      <span className="opacity-80">{`${mockStat.number} ${stats}`}</span>
                    </span>
                  </div>
                )}
              </div>
              {disclaimer && (
                <div className="text-xs opacity-60 mt-2">{disclaimer}</div>
              )}
            </motion.div>
          </div>

          {video?.url ? (
            <video
              src={getStrapiMedia(video.url) || ""}
              autoPlay
              muted
              loop
              playsInline
              className="self-start w-[400px] h-auto xl:w-[550px] lg:w-[420px] md:w-[360px] sm:w-[300px] rounded-2xl"
            />
          ) : (
            desktopImage && (
              <StrapiImage
                url={desktopImage.url}
                alternativeText={desktopImage.alternativeText}
                className="self-start w-[550px] h-auto xl:w-[480px] lg:w-[420px] md:w-[360px] sm:w-[300px] rounded-lg"
              />
            )
          )}
        </motion.div>
      )}
    </div>
  );
}
