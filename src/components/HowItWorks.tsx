import React from "react";
import { PROCESS_STEPS } from "../data/beyondCleaningData";

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-white border-y ivory-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#C7AD78] font-bold">
            How It Works
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#173D32]">
            A Simple Path to a Fresh Space.
          </h2>
        </div>

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-px bg-[#C7AD78]/45"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative text-center flex flex-col items-center space-y-3"
            >
              <div className="w-14 h-14 rounded-full bg-[#173D32] text-[#F8F7F1] border-4 border-[#F8F7F1] shadow-soft flex items-center justify-center font-serif text-xl font-bold z-10">
                {item.step}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#173D32]">
                {item.title}
              </h3>
              <p className="text-sm text-[#252B28]/75 max-w-xs leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;