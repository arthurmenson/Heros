import { ButtonLink, Feature, Image } from "@/types";
import Link from "next/link";
import { Check } from "lucide-react";
import { StrapiImage } from "./StrapiImage";

export interface CategoryHeaderProps {
  tag: string;
  title: string;
  description: string;
  consultation_url: string;
  slug: string;
  short_features: Feature[] | null;
  more_features:
    | {
        title: string;
        description: string;
        icon: Image | null;
      }[]
    | null;
  page_anchor: ButtonLink | null;
  background_gradient_from: string;
  background_gradient_to: string;
  hero_enabled: boolean;
}

export default function CategoryHeader({
  tag,
  title,
  description,
  consultation_url,
  short_features,
  more_features,
  page_anchor,
  background_gradient_from,
  background_gradient_to,
  hero_enabled,
}: CategoryHeaderProps) {
  const style = {
    "--gradient-from": background_gradient_from ?? "",
    "--gradient-to": background_gradient_to ?? "",
  } as React.CSSProperties;

  if (!hero_enabled) {
    return null;
  }

  return (
    <>
      <section className="category-header py-12 md:py-24" style={style}>
        <div>
          <div className="max-w-3xl">
            {tag && (
              <div className="inline-block bg-[rgba(230,181,145,0.2)] px-4 py-2 rounded-full mb-6">
                <span
                  className="text-[#753609]"
                  style={{ fontFamily: "'Rethink Sans', sans-serif" }}
                >
                  {tag}
                </span>
              </div>
            )}
            <h1
              className="text-4xl md:text-6xl mb-4 md:mb-6"
              style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
            >
              {title}
            </h1>
            <p
              className="text-lg md:text-xl text-gray-700"
              style={{ fontFamily: "'Rethink Sans', sans-serif" }}
            >
              {description}
            </p>
            {(consultation_url || page_anchor) && (
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 my-6 md:my-8">
                {consultation_url && (
                  <Link
                    href={consultation_url}
                    className="bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-gray-800 transition-colors text-sm md:text-base w-full sm:w-auto text-center inline-flex items-center justify-center"
                    style={{
                      fontFamily: "'Rethink Sans', sans-serif",
                      fontWeight: 600,
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Start Free Assessment
                  </Link>
                )}
                {page_anchor && (
                  <Link
                    href={page_anchor.href}
                    target={page_anchor.target || "_self"}
                    className="border border-black px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-black hover:text-white transition-colors text-sm md:text-base w-full sm:w-auto text-center inline-flex items-center justify-center"
                    style={{
                      fontFamily: "'Rethink Sans', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {page_anchor.text}
                  </Link>
                )}
              </div>
            )}
            {short_features && short_features.length > 0 && (
              <div className="flex items-center gap-6 text-sm flex-wrap">
                {short_features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check
                      className="lucide lucide-check text-[#e6b591]"
                      width={20}
                      height={20}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{feature.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      {more_features && more_features.length > 0 && (
        <section className="more-features py-8 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {more_features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  {feature.icon ? (
                    <div className="flex-shrink-0">
                      <StrapiImage
                        url={feature.icon.url}
                        alternativeText={feature.title}
                        width={32}
                        height={32}
                        className="w-8 h-8"
                      />
                    </div>
                  ) : (
                    <div className="w-8 h-8 flex-shrink-0" />
                  )}
                  <div>
                    <p
                      className="text-sm md:text-base"
                      style={{
                        fontFamily: "'Rethink Sans', sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      {feature.title}
                    </p>
                    <p className="text-xs md:text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
