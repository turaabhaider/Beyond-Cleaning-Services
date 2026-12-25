import React from "react";
import { motion } from "framer-motion";
import {
  Home,
  Sparkles,
  Building2,
  KeyRound,
  CalendarCheck,
  HardHat,
  LayoutGrid,
  PlusCircle,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "../data/beyondCleaningData";

const ICON_MAP: Record<ServiceItem["iconName"], React.FC<{ size?: number; className?: string }>> = {
  Home,
  Sparkles,
  Building2,
  KeyRound,
  CalendarCheck,
  HardHat,
  LayoutGrid,
  PlusCircle,
};

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#F8F7F1]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.24em] text-[#C7AD78] font-bold">
              Our Services
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#173D32]">
              Cleaning Solutions for Every Space
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#252B28]/75 max-w-md">
            From everyday upkeep to specialized cleaning projects, discover a
            service designed around your needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.05 }}
                className="group rounded-3xl overflow-hidden bg-white border ivory-line shadow-soft hover:-translate-y-1.5 transition-all flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-[#A8BDA8]/20">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3.5 left-3.5 w-9 h-9 rounded-xl bg-white/95 text-[#173D32] flex items-center justify-center shadow-sm">
                    <Icon size={17} />
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="text-2xl font-serif font-semibold text-[#173D32] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#252B28]/75 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-bold text-[#173D32] hover:text-[#C7AD78] pt-3 border-t ivory-line"
                  >
                    Request a Quote
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;