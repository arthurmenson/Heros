"use client";

import React from "react";
import { StrapiImage } from "./StrapiImage";
import { Star, Clock, ArrowRight, Check } from "lucide-react";

import staticImage from "../../app/heros_logo.jpeg";
import Image from "next/image";

export function CategoryDetailContent({ category }: { category: any }) {
  return (
    <section className="my-8 md:my-16 px-4" id="product-overview">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
        {/* Left Column - Images (Desktop Only) */}
        <div className="hidden md:block">
          <div className="lg:sticky lg:top-24">
            {/* Logo Image - Desktop */}
            <Image
              src={staticImage}
              alt="Payment Methods"
              width={500}
              height={50}
              className="object-contain w-full mb-6"
            />
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden mb-6 bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5] shadow-xl">
              {category.thumbnail && (
                <StrapiImage
                  url={category.thumbnail.url}
                  alternativeText={category.title}
                  className="w-full h-[450px] md:h-[650px] object-cover"
                />
              )}
            </div>
            {/* Trust Badges - Desktop */}
            {category.more_features && category.more_features.length > 0 && (
              <div className="hidden md:flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-200">
                {category.more_features?.map((feature: any, index: number) => (
                  <React.Fragment key={index}>
                    <div className="text-center flex-1">
                      {feature.icon && (
                        <StrapiImage
                          url={feature.icon.url}
                          alternativeText={feature.text || feature.title}
                          className="w-7 h-7 text-[#e6b591] mx-auto mb-2"
                        />
                      )}
                      <p
                        className="text-xs text-gray-700 font-semibold"
                        dangerouslySetInnerHTML={{ __html: feature.text || feature.title }}
                      />
                    </div>
                    {index < category.more_features.length - 1 && (
                      <div className="w-px h-12 bg-gray-300"></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Info */}
        <div>
          {/* Badge */}
          {category.tag && (
            <div className="inline-flex items-center gap-2 bg-black text-white text-sm px-5 py-2 rounded-full mb-4 shadow-md">
              <Star className="w-4 h-4 fill-current" />
              <span>{category.tag}</span>
            </div>
          )}

          {/* Rating and Members - Mobile Only (at top) */}
          <div className="flex md:hidden flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6 pb-6 border-b border-gray-200">
            {category.members && (
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e6b591] to-[#d6a172] border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#b8a89a] to-[#9a8b7e] border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c9b5a3] to-[#b5a090] border-2 border-white"></div>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">{category.members} members</p>
                  <p className="text-gray-600 text-xs">using this treatment</p>
                </div>
              </div>
            )}
            {category.rating_score && (
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-[18px] h-[18px] text-[#e6b591] fill-[#e6b591]"
                  />
                ))}
                <span className="ml-2 text-sm font-semibold">
                  {category.rating_score}
                </span>
                {category.reviews && (
                  <span className="text-xs text-gray-600 ml-1">
                    ({category.reviews} reviews)
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Title */}
          <h1
            className="text-3xl md:text-5xl mb-3 leading-tight"
            style={{ fontFamily: "'Recoleta', serif", fontWeight: 400 }}
          >
            {category.title}
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed font-semibold">
            {category.description}
          </p>

          {/* Rating and Members - Desktop Only */}
          <div className="hidden md:flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6 md:mb-8 pb-6 md:pb-8 border-b border-gray-200">
            {category.members && (
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e6b591] to-[#d6a172] border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#b8a89a] to-[#9a8b7e] border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c9b5a3] to-[#b5a090] border-2 border-white"></div>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">{category.members} members</p>
                  <p className="text-gray-600 text-xs">using this treatment</p>
                </div>
              </div>
            )}
            {category.rating_score && (
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-[18px] h-[18px] text-[#e6b591] fill-[#e6b591]"
                  />
                ))}
                <span className="ml-2 text-sm font-semibold">
                  {category.rating_score}
                </span>
                {category.reviews && (
                  <span className="text-xs text-gray-600 ml-1">
                    ({category.reviews} reviews)
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Static Pricing (matches ProductDetailContent layout) */}
          <div className="mb-6 md:mb-8">
            <div className="flex items-baseline gap-3 mb-3">
              <span className="text-4xl md:text-6xl tracking-tight">$199</span>
              <div>
                <p className="text-gray-600 text-base md:text-lg">/month</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-lg border border-red-200 text-sm">
              <Clock className="w-4 h-4" />
              <span className="font-semibold">
                Limited time offer - Save $50 on your first month
              </span>
            </div>
          </div>

          {/* Dynamic Short Features */}
          {category.short_features && category.short_features.length > 0 && (
            <div className="space-y-4 mb-8">
              {category.short_features.map((feature: any, index: number) => (
                <div className="flex items-start gap-3" key={index}>
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="w-7 h-7 flex items-center justify-center">
                      <Check className="lucide lucide-check text-[#e6b591]" />
                    </div>
                  </div>
                  <p className="text-base text-gray-900 leading-relaxed">
                    {feature.text || feature.title}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 mb-8">
            <a
              href={category.consultation_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-black text-white py-4 rounded-full hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              Start Consultation
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile Specific Elements (at the end of right column, following ProductDetailContent) */}
          <div className="md:hidden">
            {/* Logo Image - Mobile */}
            <div className="mb-6">
              <Image
                src={staticImage}
                alt="Payment Methods"
                width={500}
                height={50}
                className="object-contain w-full"
              />
            </div>

            {/* Main Image - Mobile */}
            <div className="relative rounded-3xl overflow-hidden mb-6 bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5] shadow-xl">
              {category.thumbnail && (
                <StrapiImage
                  url={category.thumbnail.url}
                  alternativeText={category.title}
                  className="w-full h-[450px] object-cover"
                />
              )}
            </div>

            {/* Trust Badges - Mobile */}
            {category.more_features && category.more_features.length > 0 && (
              <div className="flex justify-between items-center py-6 border-y border-gray-200">
                {category.more_features?.map((feature: any, index: number) => (
                  <React.Fragment key={index}>
                    <div className="flex flex-col items-center flex-1">
                      {feature.icon && (
                        <StrapiImage
                          url={feature.icon.url}
                          alternativeText={feature.text || feature.title}
                          className="w-6 h-6 text-[#e6b591] mx-auto mb-2"
                        />
                      )}
                      <p
                        className="text-xs text-gray-700 font-semibold text-center"
                        dangerouslySetInnerHTML={{ __html: feature.text || feature.title }}
                      />
                    </div>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
