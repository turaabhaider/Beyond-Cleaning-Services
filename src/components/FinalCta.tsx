import React from "react";
import { ArrowRight } from "lucide-react";

const FinalCta: React.FC = () => {
  return (
    <section className="py-20 bg-white border-t ivory-line">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-5">
        <span className="text-xs uppercase tracking-[0.24em] text-[#C7AD78] font-bold">
          Beyond Clean. Beyond Expectations.
        </span>
        <h2 className="text-4xl sm:text-6xl font-serif font-medium text-[#173D32]">
          Your Space Deserves to Feel Its Best.
        </h2>
        <p className="text-base text-[#252B28]/80 max-w-2xl mx-auto leading-relaxed">
          Let Beyond Cleaning Services help you create a cleaner, fresher, and
          more organized environment.
        </p>
        <div className="pt-2">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#173D32] text-[#F8F7F1] text-sm font-bold hover:bg-[#C7AD78] hover:text-[#173D32] transition-colors shadow-soft group"
          >
            Get Your Free Quote
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;