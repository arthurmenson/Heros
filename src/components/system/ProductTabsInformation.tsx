"use client";

import { Product } from "@/types";
import { useState } from "react";
import { StrapiImage } from "./StrapiImage";

interface ProductTabsInformationProps {
  product: Product;
}

export function ProductTabsInformation({
  product,
}: ProductTabsInformationProps) {
  const hasText = (value?: string | null) => Boolean(value?.trim());

  const hasOverviewContent =
    hasText(product.overview) || hasText(product.description);
  const hasBenefitsContent =
    !!product.benefits?.length &&
    product.benefits.some((benefit) => hasText(benefit.text) || !!benefit.icon);
  const hasHowItWorksContent =
    hasText(product.how_it_works) || !!product.steps?.length;
  const hasPricingContent = !!product.pricing?.length;
  const hasScienceContent =
    !!product.science_features?.length || !!product.science_features_short?.length;
  const hasIngredientsContent =
    !!product.ingredients?.length &&
    product.ingredients.some((ingredient) => hasText(ingredient.content));

  const tabs = [
    { id: "overview", label: "overview", visible: hasOverviewContent },
    { id: "benefits", label: "benefits", visible: hasBenefitsContent },
    {
      id: "how-it-works",
      label: "how it works",
      visible: hasHowItWorksContent,
    },
    { id: "pricing", label: "pricing", visible: hasPricingContent },
    { id: "science", label: "science", visible: hasScienceContent },
    { id: "ingredients", label: "ingredients", visible: hasIngredientsContent },
  ];

  const visibleTabs = tabs.filter((tab) => tab.visible);

  const [activeTab, setActiveTab] = useState(visibleTabs[0]?.id || "");

  if (visibleTabs.length === 0) {
    return null;
  }

  const currentActiveTab = visibleTabs.some((tab) => tab.id === activeTab)
    ? activeTab
    : visibleTabs[0].id;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section
      className="py-12 md:py-16 product-tabs-information"
      id="product-details"
    >
      <div className="max-w-7xl mx-auto">
        <div
          dir="ltr"
          data-orientation="horizontal"
          data-slot="tabs"
          className="flex flex-col gap-2"
        >
          {/* Tab List */}
          <div
            role="tablist"
            aria-orientation="horizontal"
            data-slot="tabs-list"
            className="flex items-center gap-1 mb-8 border-b border-gray-200 pb-0 overflow-x-auto scrollbar-hide"
            tabIndex={0}
            data-orientation="horizontal"
            style={{ outline: "none" }}
          >
            {visibleTabs.map((tab) => {
              const isActive = currentActiveTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`radix-:r0:-content-${tab.id}`}
                  data-state={isActive ? "active" : "inactive"}
                  id={`radix-:r0:-trigger-${tab.id}`}
                  data-slot="tabs-trigger"
                  className={`
                    cursor-pointer
                    relative
                    inline-flex
                    items-center
                    justify-center
                    px-6
                    py-3
                    text-sm
                    font-medium
                    whitespace-nowrap
                    capitalize
                    transition-all
                    duration-200
                    ease-in-out
                    border-b-2
                    border-transparent
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-offset-2
                    focus-visible:ring-gray-400
                    disabled:pointer-events-none
                    disabled:opacity-50
                    ${
                      isActive
                        ? "text-gray-900 border-b-2 border-gray-900 font-semibold"
                        : "text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }
                  `}
                  tabIndex={isActive ? 0 : -1}
                  data-orientation="horizontal"
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="relative z-10">{tab.label}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 rounded-t-full"
                      style={{ transform: "translateY(2px)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Panels */}
          {/* Overview Tab */}
          <div
            data-state={currentActiveTab === "overview" ? "active" : "inactive"}
            data-orientation="horizontal"
            role="tabpanel"
            aria-labelledby="radix-:r0:-trigger-overview"
            id="radix-:r0:-content-overview"
            tabIndex={0}
            data-slot="tabs-content"
            className={`flex-1 outline-none bg-white p-12 rounded-2xl ${
              currentActiveTab !== "overview" ? "hidden" : ""
            }`}
          >
            <div>
              <h2 className="text-3xl mb-6">Product Overview</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {product.overview || product.description}
              </p>
            </div>
          </div>

          {/* Benefits Tab */}
          <div
            data-state={currentActiveTab === "benefits" ? "active" : "inactive"}
            data-orientation="horizontal"
            role="tabpanel"
            aria-labelledby="radix-:r0:-trigger-benefits"
            id="radix-:r0:-content-benefits"
            tabIndex={0}
            data-slot="tabs-content"
            className={`flex-1 outline-none bg-white p-12 rounded-2xl ${
              currentActiveTab !== "benefits" ? "hidden" : ""
            }`}
          >
            <div>
              <h2 className="text-3xl mb-6">{`What's included`}</h2>
              {product.benefits && product.benefits.length > 0 ? (
                <div className="space-y-4">
                  {product.benefits.map((benefit, index) => (
                    <div
                      key={benefit.id || index}
                      className="flex items-start gap-4 p-5 bg-gradient-to-r from-white to-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition-shadow"
                    >
                      <div className="mt-1">
                        {benefit.icon && (
                          <StrapiImage
                            url={benefit.icon.url}
                            alternativeText={benefit.text}
                            className="w-6 h-6"
                          />
                        )}
                      </div>
                      <span className="text-lg">{benefit.text}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-lg text-gray-700 leading-relaxed">
                  No benefits information available.
                </p>
              )}
            </div>
          </div>

          {/* How It Works Tab */}
          <div
            data-state={currentActiveTab === "how-it-works" ? "active" : "inactive"}
            data-orientation="horizontal"
            role="tabpanel"
            aria-labelledby="radix-:r0:-trigger-how-it-works"
            id="radix-:r0:-content-how-it-works"
            tabIndex={0}
            data-slot="tabs-content"
            className={`flex-1 outline-none bg-white p-12 rounded-2xl ${
              currentActiveTab !== "how-it-works" ? "hidden" : ""
            }`}
          >
            <div>
              <h2 className="text-3xl mb-6">How It Works</h2>
              {product.how_it_works ? (
                <div className="space-y-6">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {product.how_it_works}
                  </p>
                  {product.steps && product.steps.length > 0 && (
                    <div className="grid grid-cols-3 gap-6 mt-8">
                      {product.steps.map((step, index) => (
                        <div
                          key={step.id || index}
                          className="text-center p-6 bg-[#f8f9fa] rounded-xl"
                        >
                          <div className="w-12 h-12 bg-[#e6b591] rounded-full flex items-center justify-center text-white text-xl mx-auto mb-4">
                            {step.num || index + 1}
                          </div>
                          <h3 className="mb-2">{step.title}</h3>
                          <p className="text-sm text-gray-600">{step.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-lg text-gray-700 leading-relaxed">
                  No information available on how it works.
                </p>
              )}
            </div>
          </div>

          {/* Pricing Tab */}
          <div
            data-state={currentActiveTab === "pricing" ? "active" : "inactive"}
            data-orientation="horizontal"
            role="tabpanel"
            aria-labelledby="radix-:r0:-trigger-pricing"
            id="radix-:r0:-content-pricing"
            tabIndex={0}
            data-slot="tabs-content"
            className={`flex-1 outline-none bg-white p-12 rounded-2xl ${
              currentActiveTab !== "pricing" ? "hidden" : ""
            }`}
          >
            <div>
              <h2 className="text-3xl mb-6">Pricing & Investment</h2>
              <div className="grid grid-cols-2 gap-8 mb-8">
                {/* First Month Card */}
                {product.pricing?.map((pricing, index) => (
                  <div
                    key={index}
                    className={`pricing-item--${pricing.variant} p-8 rounded-2xl`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      {pricing.icon && (
                        <div className="w-10 h-10 bg-[#f59e0b] rounded-full flex items-center justify-center">
                          <StrapiImage
                            url={pricing.icon.url}
                            alternativeText={pricing.title}
                          />
                        </div>
                      )}
                      <h3 className="text-2xl">{pricing.title}</h3>
                    </div>
                    <div className="mb-2">
                      <span className="text-5xl">
                        {formatPrice(pricing.price)}
                      </span>
                      {pricing.frecuency && (
                        <span className="text-gray-600">
                          /{pricing.frecuency}
                        </span>
                      )}
                    </div>
                    <p className="pricing-description mb-4">{pricing.description}</p>
                    <ul className="space-y-2 text-sm pricing-features">
                      {pricing.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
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
                  </div>
                ))}
              </div>

              {/* Included Section */}
              {product.whats_included && (
                <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
                  <h4 className="font-semibold mb-2 text-blue-900">
                    What is Included
                  </h4>
                  <p className="text-sm text-blue-900 leading-relaxed">
                    {product.whats_included}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Science Tab */}
          <div
            data-state={currentActiveTab === "science" ? "active" : "inactive"}
            data-orientation="horizontal"
            role="tabpanel"
            aria-labelledby="radix-:r0:-trigger-science"
            id="radix-:r0:-content-science"
            tabIndex={0}
            data-slot="tabs-content"
            className={`flex-1 outline-none bg-white p-12 rounded-2xl ${
              currentActiveTab !== "science" ? "hidden" : ""
            }`}
          >
            <div>
              <h2 className="text-3xl mb-6">The Science</h2>
              {hasScienceContent ? (
                <div className="space-y-6">
                  {product.science_features?.map((feature, index) => {
                    const isEven = index % 2 === 0;
                    return (
                      <div
                        key={feature.id || index}
                        className={`p-6 rounded-xl ${
                          isEven
                            ? "bg-gray-50"
                            : "bg-gradient-to-br from-[#e6b591]/10 to-[#d6a172]/10 border border-[#e6b591]/20"
                        }`}
                      >
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          {feature.icon && (
                            <StrapiImage
                              url={feature.icon.url}
                              alternativeText={feature.title}
                            />
                          )}
                          {feature.title}
                        </h4>
                        <p className="text-gray-700 leading-relaxed mb-4">
                          {feature.description}
                        </p>
                      </div>
                    );
                  })}

                  {/* Badges Grid */}
                  <div className="grid grid-cols-3 gap-4">
                    {product.science_features_short?.map((feature, index) => (
                      <div key={index} className="p-4 bg-white border-2 border-gray-200 rounded-xl text-center">
                        {feature.icon && (
                          <StrapiImage
                            className="mx-auto mb-2"
                            url={feature.icon.url}
                            alternativeText={feature.text}
                          />
                        )}
                        <p className="text-sm font-semibold">{feature.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-lg text-gray-700 leading-relaxed">
                  No science information available.
                </p>
              )}
            </div>
          </div>

          {/* Ingredients Tab */}
          <div
            data-state={currentActiveTab === "ingredients" ? "active" : "inactive"}
            data-orientation="horizontal"
            role="tabpanel"
            aria-labelledby="radix-:r0:-trigger-ingredients"
            id="radix-:r0:-content-ingredients"
            tabIndex={0}
            data-slot="tabs-content"
            className={`flex-1 outline-none bg-white p-12 rounded-2xl ${
              currentActiveTab !== "ingredients" ? "hidden" : ""
            }`}
          >
            <div>
              <h2 className="text-3xl mb-6">Ingredients</h2>
              {product.ingredients && product.ingredients.length > 0 ? (
                <div className="space-y-4">
                  {product.ingredients.map((ingredient, index) => (
                    <div
                      key={ingredient.id || index}
                      className="p-4 bg-[#f8f9fa] rounded-lg"
                    >
                      <p className="text-lg text-gray-700 leading-relaxed">
                        {ingredient.content}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-lg text-gray-700 leading-relaxed">
                  No ingredients information available.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
