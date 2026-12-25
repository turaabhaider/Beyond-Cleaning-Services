import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "../data/beyondCleaningData";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolid = scrolled || isOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-[#F8F7F1]/95 backdrop-blur-md border-b ivory-line shadow-sm py-3.5"
          : "bg-gradient-to-b from-[#173D32]/85 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <a href="#home" className="flex flex-col leading-none shrink-0">
          <span
            className={`font-serif text-2xl sm:text-[1.65rem] font-semibold transition-colors ${
              isSolid ? "text-[#173D32]" : "text-white"
            }`}
          >
            Beyond Cleaning
          </span>
          <span className="text-[9px] uppercase tracking-[0.26em] text-[#C7AD78] font-bold mt-0.5">
            Services · Gallipolis, OH
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs uppercase tracking-[0.16em] font-semibold transition-colors ${
                isSolid
                  ? "text-[#252B28]/80 hover:text-[#173D32]"
                  : "text-[#F8F7F1]/85 hover:text-[#C7AD78]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block shrink-0">
          <a
            href="#contact"
            className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.15em] font-bold transition-colors shadow-soft ${
              isSolid
                ? "bg-[#173D32] text-[#F8F7F1] hover:bg-[#C7AD78] hover:text-[#173D32]"
                : "bg-[#C7AD78] text-[#173D32] hover:bg-[#F8F7F1]"
            }`}
          >
            Get a Free Quote
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`lg:hidden p-2 rounded-full transition-colors ${
            isSolid
              ? "text-[#173D32] hover:bg-[#A8BDA8]/25"
              : "text-white hover:bg-white/15"
          }`}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#F8F7F1] border-b ivory-line"
            aria-label="Mobile navigation"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm uppercase tracking-[0.15em] font-semibold text-[#173D32] py-2 border-b ivory-line"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 text-center px-5 py-3 rounded-full bg-[#173D32] text-[#F8F7F1] text-xs uppercase tracking-[0.15em] font-bold"
              >
                Get a Free Quote
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;