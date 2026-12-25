import React from "react";
import { Star, ExternalLink } from "lucide-react";
import { BUSINESS_INFO } from "../data/beyondCleaningData";

const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#F8F7F1]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <span className="text-xs uppercase tracking-[0.24em] text-[#C7AD78] font-bold">
          Customer Reviews
        </span>
        <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#173D32]">
          A Reputation Built on Quality.
        </h2>

        <div className="inline-flex flex-col sm:flex-row items-center gap-5 px-8 py-6 rounded-3xl bg-white border ivory-line shadow-soft">
          <div
            className="flex items-center gap-1 text-[#C7AD78]"
            aria-label="4.9 out of 5 stars"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={22} fill="currentColor" />
            ))}
          </div>
          <div className="text-left">
            <p className="font-serif text-3xl font-bold text-[#173D32] leading-none">
              {BUSINESS_INFO.rating} out of 5
            </p>
            <p className="text-xs text-[#252B28]/75 mt-1">
              Based on {BUSINESS_INFO.reviewCount} Google reviews
            </p>
          </div>
        </div>

        <div>
          <a
            href={BUSINESS_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#173D32] text-[#F8F7F1] text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#C7AD78] hover:text-[#173D32] transition-colors"
          >
            View Google Reviews
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;