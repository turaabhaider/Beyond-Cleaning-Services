import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Expand } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "../data/beyondCleaningData";

const GallerySection: React.FC = () => {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-24 bg-[#F8F7F1]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#C7AD78] font-bold">
            Our Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#173D32]">
            The Difference Is in the Details.
          </h2>
          <p className="text-sm text-[#252B28]/70">
            Representative cleaning imagery used as replaceable placeholders
            until verified project photos are added.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#A8BDA8]/20 shadow-soft text-left"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#173D32]/85 via-[#173D32]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-5 text-[#F8F7F1]">
                <div className="self-end w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Expand size={15} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C7AD78] font-bold">
                    {item.category}
                  </span>
                  <p className="font-serif text-2xl text-white leading-tight">
                    {item.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-[#173D32]/90 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-card"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#173D32] text-white flex items-center justify-center hover:bg-[#C7AD78] hover:text-[#173D32] transition-colors"
              >
                <X size={18} />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-5 flex items-center justify-between">
                <p className="font-serif text-2xl text-[#173D32] font-semibold">
                  {selected.title}
                </p>
                <span className="text-xs text-[#252B28]/65">
                  {selected.category}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;