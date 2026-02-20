"use client";

import { Product } from "@/types";
import Link from "next/link";
import React, { useState } from "react";
import { StrapiImage } from "./StrapiImage";
import { Star, Clock, ArrowRight } from "lucide-react";
import paymentImage from "../../app/payment-methods.jpg";
import Image from "next/image";

export function ProductDetailContent({ product }: { product: Product }) {
  const [selectedImageIndex] = useState(0);
  const allImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.thumbnail];

  const selectedImage = allImages[selectedImageIndex] || product.thumbnail;
  const features =
    product.features && product.features.length > 0
      ? product.features
      : product.benefits || [];

  // Calculate discount
  const discount =
    product.original_price && product.price
      ? product.original_price - product.price
      : 0;

  // Format price
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section className="my-8 md:my-16 px" id="product-overview">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
        {/* Left Column - Images */}
        <div className="hidden md:block">
          <div className="lg:sticky lg:top-24">
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden mb-6 bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5] shadow-xl">
              {selectedImage && (
                <StrapiImage
                  url={selectedImage.url}
                  alternativeText={product.title}
                  className="w-full h-[450px] md:h-[650px] object-contain object-center p-8"
                />
              )}
            </div>
            {/* Trust Badges - Desktop */}
            <div className="hidden md:flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-200">
              {product.more_features.map((feature, index) => (
                <React.Fragment key={index}>
                  <div className="text-center flex-1">
                    {feature.icon && (
                      <StrapiImage
                        url={feature.icon.url}
                        alternativeText={feature.text}
                        className="w-7 h-7 text-[#e6b591] mx-auto mb-2"
                      />
                    )}
                    <p
                      className="text-xs text-gray-700 font-semibold"
                      dangerouslySetInnerHTML={{ __html: feature.text }}
                    />
                  </div>
                  {index < product.more_features.length - 1 && (
                    <div className="w-px h-12 bg-gray-300"></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Product Info */}
        <div>
          {/* Badge */}
          {product.tag && (
            <div className="inline-flex items-center gap-2 bg-black text-white text-sm px-5 py-2 rounded-full mb-4 shadow-md">
              <Star className="w-4 h-4 fill-current" />
              <span>{product.tag}</span>
            </div>
          )}

          {/* Rating and Members */}
          <div className="flex md:hidden flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6 md:mb-8 pb-6 md:pb-8 border-b border-gray-200">
            {product.members && (
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e6b591] to-[#d6a172] border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#b8a89a] to-[#9a8b7e] border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c9b5a3] to-[#b5a090] border-2 border-white"></div>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">{product.members} members</p>
                  <p className="text-gray-600 text-xs">using this treatment</p>
                </div>
              </div>
            )}
            {product.rating_score && (
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-[18px] h-[18px] text-[#e6b591] fill-[#e6b591]"
                  />
                ))}
                <span className="ml-2 text-sm font-semibold">
                  {product.rating_score}/5
                </span>
                {product.reviews && (
                  <span className="text-xs text-gray-600 ml-1">
                    ({product.reviews} reviews)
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
            {product.title}
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed font-semibold">
            {product.description}
          </p>

          {/* Rating and Members */}
          <div className="hidden md:flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-6 md:mb-8 pb-6 md:pb-8 border-b border-gray-200">
            {product.members && (
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e6b591] to-[#d6a172] border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#b8a89a] to-[#9a8b7e] border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c9b5a3] to-[#b5a090] border-2 border-white"></div>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">{product.members} members</p>
                  <p className="text-gray-600 text-xs">using this treatment</p>
                </div>
              </div>
            )}
            {product.rating_score && (
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-[18px] h-[18px] text-[#e6b591] fill-[#e6b591]"
                  />
                ))}
                <span className="ml-2 text-sm font-semibold">
                  {product.rating_score}/5
                </span>
                {product.reviews && (
                  <span className="text-xs text-gray-600 ml-1">
                    ({product.reviews} reviews)
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Pricing */}
          <div className="mb-6 md:mb-8">
            <div className="flex items-baseline gap-3 mb-3">
              <span className="text-4xl md:text-6xl tracking-tight">
                {formatPrice(product.price)}
              </span>
              <div>
                <p className="text-gray-600 text-base md:text-lg">
                  /{product.frequency || "month"}
                </p>
                {product.original_price &&
                  product.original_price > product.price && (
                    <p className="text-sm text-gray-500 line-through">
                      {formatPrice(product.original_price)}
                    </p>
                  )}
              </div>
            </div>
            {discount > 0 && (
              <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-lg border border-red-200 text-sm">
                <Clock className="w-4 h-4" />
                <span className="font-semibold">
                  Limited time offer - Save {formatPrice(discount)} on your
                  first {product.frequency || "month"}
                </span>
              </div>
            )}
          </div>

          {/* Features */}
          {features.length > 0 && (
            <div className="space-y-4 mb-8">
              {features.slice(0, 3).map((feature, index) => {
                return (
                  <div
                    key={feature.id || index}
                    className="flex items-start gap-3"
                  >
                    {feature.icon && (
                      <div className="flex-shrink-0 mt-0.5">
                        <div className="w-7 h-7 rounded-full border-2 border-[#e6b591] flex items-center justify-center">
                          <StrapiImage
                            url={feature.icon.url}
                            alternativeText={feature.text}
                          />
                        </div>
                      </div>
                    )}
                    <p className="text-base text-gray-900 leading-relaxed">
                      {feature.text}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 mb-8">
            {product.buy_url ? (
              <Link
                href={product.buy_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-black text-white py-4 rounded-full hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                Start Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <button
                disabled
                className="flex-1 bg-gray-400 text-white py-4 rounded-full cursor-not-allowed flex items-center justify-center gap-2"
              >
                Coming soon
              </button>
            )}
          </div>

          {/* Payment Info */}
          {product.pay_info && (
            <div className="mb-8 p-6 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex-1">
                  <p className="text-base mb-1">
                    <span className="font-semibold">{product.pay_info}</span>
                  </p>
                  {product.pay_details && (
                    <p className="text-sm text-gray-600">
                      {product.pay_details}
                    </p>
                  )}
                </div>
                <div className="w-full md:w-auto flex items-center justify-center">
                  <Image
                    src={paymentImage}
                    alt="Klarna and Afterpay"
                    className="w-full max-w-[300px] h-auto"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Trust Badges - Mobile */}
          <div className="relative rounded-3xl overflow-hidden mb-6 bg-gradient-to-br from-[#faf8f5] to-[#f0ebe5] shadow-xl md:hidden">
            {selectedImage && (
              <StrapiImage
                url={selectedImage.url}
                alternativeText={product.title}
                className="w-full h-[450px] md:h-[650px] object-contain object-center p-8"
              />
            )}
          </div>
          <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-200 md:hidden">
            {product.more_features.map((feature, index) => (
              <React.Fragment key={index}>
                <div>
                  {feature.icon && (
                    <StrapiImage
                      url={feature.icon.url}
                      alternativeText={feature.text}
                      className="w-6 h-6 text-[#e6b591] mx-auto mb-2"
                    />
                  )}
                  <p className="text-xs text-gray-700 font-semibold text-center" dangerouslySetInnerHTML={{__html: feature.text}}></p>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
