"use client";

import { Product } from "@/types";
import { StrapiImage } from "./StrapiImage";

interface HowItWorksBlockProps {
  product: Product;
}

export function HowItWorksBlock({ product }: HowItWorksBlockProps) {
  const howItWorksData = product.how_it_works_block;

  if (!howItWorksData || !howItWorksData.steps || howItWorksData.steps.length === 0) {
    return null;
  }

  const { title, steps, image } = howItWorksData;

  return (
    <section className="how-it-works-block py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          {title && (
            <h2
              className="text-3xl md:text-5xl mb-8"
              style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
            >
              {title}
            </h2>
          )}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={`step-${step.num}-${index}`} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#e6b591] rounded-full flex items-center justify-center text-white text-xl font-semibold">
                  {step.num}
                </div>
                <div>
                  <h3
                    className="text-xl mb-2"
                    style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-gray-700">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {image && (
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <StrapiImage
              url={image.url}
              alternativeText={image.alternativeText || title || "How It Works"}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}

