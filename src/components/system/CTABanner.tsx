"use client";

import { CTABannerProps } from "@/types";
import Link from "next/link";
import { StrapiImage } from "./StrapiImage";

export function CTABanner(props: CTABannerProps) {
  const ctaData = props;

  if (!ctaData || !ctaData.button) {
    return null;
  }

  const { title, description, disclaimer, button, bg_image } = ctaData;

  return (
    <section className="cta-banner py-12 md:py-20 px-4 md:px-20 text-white">
      {bg_image && (
        <div className="cta-banner__bg-image-container">
          <StrapiImage
            className="cta-banner__bg-image"
            url={bg_image.url}
            alternativeText={title}
          />
        </div>
      )}
      <div className="cta-banner__content max-w-4xl mx-auto text-center">
        {title && (
          <h2
            className="text-3xl md:text-5xl mb-4 md:mb-6"
            style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
          >
            {title}
          </h2>
        )}
        {description && (
          <p className="text-lg md:text-xl mb-6 md:mb-8 opacity-90">
            {description}
          </p>
        )}
        {button && (
          <Link
            href={button.href}
            target={button.target || "_self"}
            className="bg-white text-black px-8 md:px-12 py-4 rounded-full hover:bg-gray-100 transition-colors text-lg w-full sm:w-auto inline-block"
          >
            {button.text}
          </Link>
        )}
        {disclaimer && (
          <p className="mt-6 text-sm opacity-75">{disclaimer}</p>
        )}
      </div>
    </section>
  );
}

