import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageLayout } from '../components/layout/PageLayout';
import { EditorialImage } from '../components/ui/EditorialImage';
import { GALLERY_DATA } from '../data/hotelData';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = ['ALL', 'ARCHITECTURE', 'INTERIORS', 'GASTRONOMY', 'WELLNESS'];

  const filteredItems = activeFilter === 'ALL'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category.toUpperCase() === activeFilter);

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-6">
        {/* Header */}
        <div className="border-b border-neutral-300 pb-12 mb-12">
          <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-3">
            VISUAL MONOGRAPH
          </span>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-none">
            EDITORIAL GALLERY
          </h1>
          <p className="font-body text-sm text-neutral-600 max-w-2xl mt-4 leading-relaxed">
            A permanent archive of shadows, raw stone, and coastal geometry. Curated moments captured across our architecture and living suites.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-neutral-200">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`font-body text-xs tracking-[0.25em] uppercase px-5 py-2 transition-colors duration-300 ${
                  activeFilter === f
                    ? 'bg-[#0A0A0A] text-[#F5F3EF]'
                    : 'bg-transparent text-neutral-600 hover:text-black border border-neutral-300'
                }`}
                data-cursor="link"
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-24">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col group cursor-pointer"
              onClick={() => setLightboxIndex(idx)}
            >
              <EditorialImage
                src={item.image}
                alt={item.title}
                aspectRatio={idx % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'}
                caption={item.title}
              />
              <div className="mt-4 flex justify-between items-baseline font-body text-xs text-neutral-500 uppercase border-b border-neutral-300 pb-2">
                <span className="font-semibold text-[#0A0A0A]">{item.title}</span>
                <span>{item.category} · {item.year}</span>
              </div>
              <p className="font-body text-[11px] text-neutral-600 mt-2 leading-snug">
                {item.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A] text-[#F5F3EF] flex flex-col justify-between p-6 sm:p-12 overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex justify-between items-center border-b border-neutral-800 pb-4 z-10">
              <div className="font-body text-xs tracking-[0.3em] uppercase text-neutral-400">
                ARCHIVE {lightboxIndex + 1} OF {filteredItems.length} — {filteredItems[lightboxIndex].category}
              </div>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 hover:bg-neutral-800 text-white transition-colors"
                aria-label="Close Lightbox"
              >
                <X size={24} />
              </button>
            </div>

            {/* Main Image Display */}
            <div className="relative my-auto flex items-center justify-center max-h-[75vh]">
              <button
                onClick={handlePrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-white hover:text-black transition-colors text-white z-10"
                aria-label="Previous image"
              >
                <ChevronLeft size={28} />
              </button>

              <motion.img
                key={filteredItems[lightboxIndex].id}
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="max-h-[70vh] max-w-full object-contain grayscale contrast-105"
              />

              <button
                onClick={handleNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-white hover:text-black transition-colors text-white z-10"
                aria-label="Next image"
              >
                <ChevronRight size={28} />
              </button>
            </div>

            {/* Bottom Caption */}
            <div className="border-t border-neutral-800 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center font-body text-xs text-neutral-400 uppercase gap-2">
              <span className="font-display text-2xl text-[#F5F3EF]">
                {filteredItems[lightboxIndex].title}
              </span>
              <p className="max-w-md text-right text-neutral-300">
                {filteredItems[lightboxIndex].caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
};
