import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS, SERVICES } from "../data/beyondCleaningData";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#173D32] text-[#F8F7F1]/85 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          <div className="space-y-3">
            <h3 className="font-serif text-3xl font-semibold text-white">
              Beyond Cleaning Services
            </h3>
            <p className="text-sm text-[#F8F7F1]/75 leading-relaxed">
              {BUSINESS_INFO.tagline} Residential, commercial, and specialized
              property-care cleaning across Gallipolis, Ohio.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#C7AD78]">
              <MapPin size={14} /> {BUSINESS_INFO.location}
            </p>
          </div>

          <div>
            <h4 className="font-serif text-xl text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F8F7F1]/75 hover:text-[#C7AD78] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl text-white mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#F8F7F1]/75 hover:text-[#C7AD78] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-[#F8F7F1]/80 hover:text-white"
                >
                  <Phone size={15} /> {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2 text-[#F8F7F1]/80 hover:text-white break-all"
                >
                  <Mail size={15} className="shrink-0" /> {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F8F7F1]/65">
          <p>
            © {new Date().getFullYear()} Beyond Cleaning Services. All rights
            reserved.
          </p>
          <p className="text-[#C7AD78]">
            Prototype by Dixio for Beyond Cleaning Services
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;