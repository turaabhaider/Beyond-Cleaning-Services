import React from "react";
import { ArrowRight, Check } from "lucide-react";

const BENEFITS = [
  "Attention to Detail",
  "Flexible Cleaning Solutions",
  "Personalized Service Options",
];

const SignatureExperience: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white border-y ivory-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[2.25rem] overflow-hidden border ivory-line shadow-card bg-[#F8F7F1] p-2.5">
              <img
                src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1100&q=80"
                alt="Immaculate, organized home interior"
                loading="lazy"
                className="w-full h-[380px] sm:h-[460px] object-cover rounded-[1.75rem]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.24em] text-[#C7AD78] font-bold">
              Signature Experience
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#173D32]">
              More Than Cleaning. A Fresh Start.
            </h2>
            <p className="text-base text-[#252B28]/80 leading-relaxed">
              A properly cleaned and organized environment brings calm to your
              day and pride to your space. Beyond Cleaning Services takes the
              time to care for the surfaces, corners, and details that make a
              home or workplace feel genuinely refreshed.
            </p>

            <ul className="space-y-3 pt-1">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#A8BDA8]/30 text-[#173D32] flex items-center justify-center shrink-0">
                    <Check size={14} />
                  </span>
                  <span className="text-sm font-semibold text-[#173D32]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#173D32] text-[#F8F7F1] text-sm font-semibold hover:bg-[#C7AD78] hover:text-[#173D32] transition-colors shadow-soft group"
              >
                Let&apos;s Refresh Your Space
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignatureExperience;