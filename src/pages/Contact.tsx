import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PageLayout } from '../components/layout/PageLayout';
import { InteractiveMap } from '../components/ui/InteractiveMap';
import { useSoundEngine } from '../hooks/useSoundEngine';
import { MapPin, Phone, Mail, Clock, Check } from 'lucide-react';

export const Contact: React.FC = () => {
  const { playHoverSound, playSubmitSound } = useSoundEngine();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'GENERAL INQUIRY',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSubmitSound();
    setSubmitted(true);
  };

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-6">
        {/* Header */}
        <div className="border-b border-neutral-300 pb-12 mb-16">
          <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-3">
            CONCIERGE & CORRESPONDENCE
          </span>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-none">
            GET IN TOUCH
          </h1>
          <p className="font-body text-sm text-neutral-600 max-w-2xl mt-4 leading-relaxed">
            Our private concierge team is at your disposal 24 hours a day. Whether inquiring about custom stays, press features, or private property buyouts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-24">
          {/* Left Column: Direct Contact Info & Real Interactive Map */}
          <div className="lg:col-span-6 space-y-10">
            <div>
              <span className="font-body text-[10px] tracking-[0.3em] uppercase text-neutral-500 block mb-4">
                PROPERTY COORDINATES
              </span>
              <div className="p-6 border border-neutral-300 bg-neutral-100/50 space-y-6 font-body text-xs">
                <div className="flex items-start space-x-4">
                  <MapPin size={18} className="text-black flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block uppercase">ADDRESS</span>
                    <p className="text-neutral-600 mt-1">
                      Ukkadam Sector, Lakefront<br />
                      Coimbatore, Tamil Nadu 641001, India
                    </p>
                    <span className="font-mono text-[10px] text-neutral-500 mt-1 block">
                      10.9934° N, 76.9602° E
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-4 border-t border-neutral-200 pt-4">
                  <Phone size={18} className="text-black flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block uppercase">CONCIERGE DIRECT</span>
                    <p className="text-neutral-600 mt-1">+91 422 8920 4000</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 border-t border-neutral-200 pt-4">
                  <Mail size={18} className="text-black flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block uppercase">EMAIL ENQUIRIES</span>
                    <p className="text-neutral-600 mt-1">concierge@monolithhotel.com</p>
                    <p className="text-neutral-600">press@monolithhotel.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 border-t border-neutral-200 pt-4">
                  <Clock size={18} className="text-black flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block uppercase">RECEPTION HOURS</span>
                    <p className="text-neutral-600 mt-1">24 HOURS DAILY · DESK & PRIVATE BUTLER</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Real OpenSource Interactive Leaflet Map */}
            <div>
              <span className="font-body text-[10px] tracking-[0.3em] uppercase text-neutral-500 block mb-3">
                INTERACTIVE LOCATION MAP (GEOLOCATED)
              </span>
              <InteractiveMap />
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-6">
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-neutral-500 block mb-4">
              DIRECT CORRESPONDENCE FORM
            </span>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-neutral-100 border border-neutral-300 p-12 text-center"
              >
                <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check size={24} />
                </div>
                <h3 className="font-display text-4xl uppercase mb-2">DISPATCH TRANSMITTED</h3>
                <p className="font-body text-xs text-neutral-600 uppercase tracking-widest leading-relaxed max-w-md mx-auto">
                  THANK YOU FOR YOUR MESSAGE. OUR HEAD CONCIERGE WILL REVIEW YOUR INQUIRY AND RESPOND WITHIN TWO HOURS.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  onMouseEnter={playHoverSound}
                  className="mt-8 font-body text-xs tracking-widest uppercase border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 font-body text-xs">
                <div>
                  <label className="block tracking-wider uppercase text-neutral-600 mb-2">YOUR FULL NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="E.G. MADELINE VANCE"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase"
                  />
                </div>

                <div>
                  <label className="block tracking-wider uppercase text-neutral-600 mb-2">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    placeholder="M.VANCE@DOMAIN.COM"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase"
                  />
                </div>

                <div>
                  <label className="block tracking-wider uppercase text-neutral-600 mb-2">INQUIRY TYPE</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase tracking-wider cursor-pointer"
                  >
                    <option value="GENERAL INQUIRY">GENERAL STAY INQUIRY</option>
                    <option value="PRESS">PRESS & EDITORIAL FEATURES</option>
                    <option value="EVENTS">PRIVATE EVENTS & BUYOUTS</option>
                    <option value="CAREERS">ATELIER CAREERS</option>
                  </select>
                </div>

                <div>
                  <label className="block tracking-wider uppercase text-neutral-600 mb-2">MESSAGE / DETAILS</label>
                  <textarea
                    rows={6}
                    required
                    placeholder="PLEASE STATE YOUR DATES, PARTY SIZE, OR SPECIAL REQUIREMENTS..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  onMouseEnter={playHoverSound}
                  className="w-full bg-[#0A0A0A] text-[#F5F3EF] font-body text-xs tracking-[0.3em] uppercase py-5 font-semibold hover:bg-neutral-800 transition-colors"
                  data-cursor="link"
                >
                  TRANSMIT INQUIRY →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};
