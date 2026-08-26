import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageLayout } from '../components/layout/PageLayout';
import { EditorialImage } from '../components/ui/EditorialImage';
import { ArrowButton } from '../components/ui/ArrowButton';
import { EXPERIENCES_DATA } from '../data/hotelData';
import type { ExperienceItem } from '../data/hotelData';
import { X, Check } from 'lucide-react';

export const Experience: React.FC = () => {
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedExp(null);
    }, 2500);
  };

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-6">
        {/* Header */}
        <div className="border-b border-neutral-300 pb-12 mb-16">
          <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-3">
            RITUALS & EXPEDITIONS
          </span>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-none">
            CURATED EXPERIENCES
          </h1>
          <p className="font-body text-sm text-neutral-600 max-w-2xl mt-4 leading-relaxed">
            Immerse yourself in high-fashion stillness. Subterranean salt pools, wood-fired coastal omakase, and private teak cutter voyages along the Coromandel shore.
          </p>
        </div>

        {/* Experience Cards Stack */}
        <div className="space-y-24 pb-24">
          {EXPERIENCES_DATA.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-neutral-300 pb-16 ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                <EditorialImage
                  src={exp.image}
                  alt={exp.title}
                  aspectRatio="aspect-[16/10]"
                  caption={`${exp.title} — ${exp.category}`}
                  onClick={() => setSelectedExp(exp)}
                />
              </div>

              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-neutral-500 block mb-2">
                  0{idx + 1} // {exp.category} · {exp.timing}
                </span>
                <h2 className="font-display text-4xl sm:text-5xl uppercase mb-4 leading-none">
                  {exp.title}
                </h2>
                <h3 className="font-body text-xs tracking-widest uppercase font-semibold text-neutral-800 mb-4">
                  {exp.subtitle}
                </h3>
                <p className="font-body text-xs text-neutral-600 leading-relaxed mb-6">
                  {exp.description}
                </p>

                <div className="border-t border-neutral-300 pt-4 mb-6">
                  <span className="font-body text-[10px] tracking-widest text-neutral-500 uppercase block mb-3">
                    HIGHLIGHTS
                  </span>
                  <div className="grid grid-cols-2 gap-2 font-body text-xs text-neutral-800">
                    {exp.details.map((detail, i) => (
                      <div key={i} className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-black rounded-full mr-2" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <ArrowButton
                  text="REQUEST RESERVATION"
                  onClick={() => setSelectedExp(exp)}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* EXPERIENCE RESERVATION MODAL */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-[#F5F3EF] text-[#0A0A0A] w-full max-w-lg border border-neutral-400 p-8 relative my-auto shadow-2xl"
            >
              <button
                onClick={() => setSelectedExp(null)}
                className="absolute top-6 right-6 p-2 bg-neutral-200 text-neutral-800 hover:bg-black hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              {bookingSuccess ? (
                <div className="py-12 text-center">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={24} />
                  </div>
                  <h3 className="font-display text-3xl uppercase mb-2">RESERVATION REQUESTED</h3>
                  <p className="font-body text-xs text-neutral-600 uppercase tracking-widest">
                    OUR CONCIERGE WILL CONFIRM YOUR TIMING SHORTLY.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit}>
                  <span className="font-body text-[10px] tracking-[0.3em] uppercase text-neutral-500 block mb-1">
                    EXPERIENCE INQUIRY
                  </span>
                  <h2 className="font-display text-3xl uppercase border-b border-neutral-300 pb-3 mb-6">
                    {selectedExp.title}
                  </h2>

                  <div className="space-y-4 font-body text-xs mb-6">
                    <div>
                      <label className="block tracking-wider uppercase text-neutral-600 mb-1">GUEST NAME</label>
                      <input
                        type="text"
                        required
                        placeholder="ALEXANDER VANCE"
                        className="w-full bg-white border border-neutral-300 p-3 text-black focus:outline-none focus:border-black uppercase"
                      />
                    </div>
                    <div>
                      <label className="block tracking-wider uppercase text-neutral-600 mb-1">PREFERRED DATE & TIME</label>
                      <input
                        type="datetime-local"
                        required
                        className="w-full bg-white border border-neutral-300 p-3 text-black focus:outline-none focus:border-black uppercase"
                      />
                    </div>
                    <div>
                      <label className="block tracking-wider uppercase text-neutral-600 mb-1">SPECIAL NOTES / DIETARY</label>
                      <textarea
                        rows={2}
                        placeholder="ANY SPECIFIC PREFERENCES..."
                        className="w-full bg-white border border-neutral-300 p-3 text-black focus:outline-none focus:border-black uppercase resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0A0A0A] text-[#F5F3EF] font-body text-xs tracking-[0.25em] uppercase py-4 font-semibold hover:bg-neutral-800 transition-colors"
                  >
                    SUBMIT CONCIERGE REQUEST →
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
};
