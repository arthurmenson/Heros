"use client";

import { Product } from "@/types";

interface ProductReviewsProps {
  product: Product;
}

export function ProductReviews({ product }: ProductReviewsProps) {
  const reviewsData = product.product_reviews;

  if (!reviewsData || !reviewsData.reviews || reviewsData.reviews.length === 0) {
    return null;
  }

  const { title, reviews } = reviewsData;

  const renderStars = (stars: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-xl ${
          index < stars ? "text-yellow-400" : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <section className="product-reviews py-16 md:py-24">
      <div>
        {title && (
          <div className="text-center mb-12 md:mb-16">
            <h2
              className="text-3xl md:text-5xl mb-4"
              style={{ fontFamily: "'Recoleta', serif", fontWeight: 600 }}
            >
              {title}
            </h2>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <div
              key={`review-${index}`}
              className="bg-white p-6 md:p-8 rounded-2xl shadow-md"
            >
              <div className="flex items-center gap-1 mb-4">
                {renderStars(review.stars)}
              </div>
              <p className="text-gray-700 mb-4 italic">{review.content}</p>
              <p className="font-semibold">— {review.author_name}</p>
              <p className="text-sm text-gray-500">{review.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

