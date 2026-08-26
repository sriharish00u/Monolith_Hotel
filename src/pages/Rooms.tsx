import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Check, ArrowRight } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { EditorialImage } from '../components/ui/EditorialImage';
import { ROOMS_DATA } from '../data/hotelData';
import type { Room } from '../data/hotelData';

export const Rooms: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeModalRoom, setActiveModalRoom] = useState<Room | null>(null);
  const navigate = useNavigate();

  const categories = ['ALL', 'SUITE', 'VILLA', 'PENTHOUSE'];

  const filteredRooms = selectedCategory === 'ALL'
    ? ROOMS_DATA
    : ROOMS_DATA.filter((r) => r.category.toUpperCase() === selectedCategory);

  const handleBookRoom = (roomId: string) => {
    setActiveModalRoom(null);
    navigate(`/book?roomId=${roomId}`);
  };

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-6">
        {/* Page Header */}
        <div className="border-b border-neutral-300 pb-12 mb-12">
          <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-3">
            ACCOMMODATIONS & RESIDENCES
          </span>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-none">
            PRIVATE SANCTUARIES
          </h1>
          <p className="font-body text-sm text-neutral-600 max-w-2xl mt-4 leading-relaxed">
            Every residence at L’Édition is sculpted from solid black basalt, raw teak, and floor-to-ceiling glass framing the Bay of Bengal. Accompanied by 24-hour dedicated butler service.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-4 mt-10 pt-6 border-t border-neutral-200">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-body text-xs tracking-[0.25em] uppercase px-5 py-2 transition-colors duration-300 ${
                  selectedCategory === cat
                    ? 'bg-[#0A0A0A] text-[#F5F3EF]'
                    : 'bg-transparent text-neutral-600 hover:text-black border border-neutral-300'
                }`}
                data-cursor="link"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 pb-24">
          {filteredRooms.map((room) => (
            <motion.div
              key={room.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
              className="border-b border-neutral-300 pb-12 flex flex-col justify-between"
            >
              <div>
                <EditorialImage
                  src={room.primaryImage}
                  alt={room.name}
                  aspectRatio="aspect-[16/10]"
                  caption={`${room.name} — ${room.view}`}
                  onClick={() => setActiveModalRoom(room)}
                />

                <div className="mt-8 flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-neutral-200 pb-4">
                  <div>
                    <span className="font-body text-[10px] tracking-[0.3em] uppercase text-neutral-500 block">
                      {room.category} · {room.sizeSqM} M² / {Math.round(room.sizeSqM * 10.764)} SQ FT
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl uppercase mt-1">
                      {room.name}
                    </h2>
                  </div>
                  <div className="mt-2 sm:mt-0 text-left sm:text-right">
                    <span className="font-mono text-xl font-medium block">${room.pricePerNight}</span>
                    <span className="font-body text-[10px] text-neutral-500 uppercase tracking-widest">PER NIGHT EXCL. TAXES</span>
                  </div>
                </div>

                <p className="font-body text-xs text-neutral-600 mt-4 leading-relaxed">
                  {room.description}
                </p>

                {/* Key Amenities Pills */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {room.amenities.slice(0, 3).map((amenity, i) => (
                    <span
                      key={i}
                      className="font-body text-[10px] tracking-wider uppercase bg-neutral-200 text-neutral-800 px-3 py-1"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="mt-8 flex items-center justify-between pt-4 border-t border-neutral-200">
                <button
                  onClick={() => setActiveModalRoom(room)}
                  className="font-body text-xs tracking-[0.25em] uppercase text-neutral-800 hover:text-black underline underline-offset-4 font-semibold"
                  data-cursor="link"
                >
                  VIEW RESIDENCE SPECS
                </button>
                <button
                  onClick={() => handleBookRoom(room.id)}
                  className="font-body text-xs tracking-[0.25em] uppercase bg-[#0A0A0A] text-[#F5F3EF] px-6 py-2.5 hover:bg-neutral-800 transition-colors"
                  data-cursor="link"
                >
                  RESERVE →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ROOM DETAIL MODAL */}
      <AnimatePresence>
        {activeModalRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-[#F5F3EF] text-[#0A0A0A] w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-neutral-400 p-6 md:p-12 relative my-auto shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalRoom(null)}
                className="absolute top-6 right-6 p-2 bg-neutral-200 text-neutral-800 hover:bg-black hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Header */}
              <span className="font-body text-[10px] tracking-[0.35em] text-neutral-500 uppercase block mb-2">
                RESIDENCE SPECS // {activeModalRoom.category}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase border-b border-neutral-300 pb-4 mb-6">
                {activeModalRoom.name}
              </h2>

              {/* Gallery Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {activeModalRoom.gallery.map((img, idx) => (
                  <EditorialImage
                    key={idx}
                    src={img}
                    alt={`${activeModalRoom.name} gallery ${idx}`}
                    aspectRatio="aspect-[4/3]"
                  />
                ))}
              </div>

              {/* Specifications */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-neutral-300 mb-8 font-body text-xs">
                <div>
                  <span className="text-neutral-500 uppercase tracking-widest block text-[10px]">FLOOR AREA</span>
                  <span className="font-mono text-sm font-semibold">{activeModalRoom.sizeSqM} M²</span>
                </div>
                <div>
                  <span className="text-neutral-500 uppercase tracking-widest block text-[10px]">OCCUPANCY</span>
                  <span className="font-semibold uppercase">{activeModalRoom.maxGuests} GUESTS</span>
                </div>
                <div>
                  <span className="text-neutral-500 uppercase tracking-widest block text-[10px]">ORIENTATION</span>
                  <span className="font-semibold uppercase">{activeModalRoom.view}</span>
                </div>
                <div>
                  <span className="text-neutral-500 uppercase tracking-widest block text-[10px]">RATE</span>
                  <span className="font-mono text-sm font-semibold">${activeModalRoom.pricePerNight} / NIGHT</span>
                </div>
              </div>

              {/* Description & Full Amenities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 font-body text-xs">
                <div>
                  <h3 className="font-display text-xl uppercase mb-3">OVERVIEW</h3>
                  <p className="text-neutral-700 leading-relaxed">
                    {activeModalRoom.description}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl uppercase mb-3">INCLUDED AMENITIES</h3>
                  <ul className="space-y-2">
                    {activeModalRoom.amenities.map((item, index) => (
                      <li key={index} className="flex items-center text-neutral-800">
                        <Check size={14} className="mr-2 text-black flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-neutral-300 gap-4">
                <span className="font-mono text-lg font-bold">
                  TOTAL: ${activeModalRoom.pricePerNight} <span className="font-normal text-xs text-neutral-500">/ NIGHT</span>
                </span>
                <button
                  onClick={() => handleBookRoom(activeModalRoom.id)}
                  className="w-full sm:w-auto bg-[#0A0A0A] text-[#F5F3EF] font-body text-xs tracking-[0.25em] uppercase px-8 py-4 hover:bg-neutral-800 transition-colors flex items-center justify-center gap-3"
                  data-cursor="link"
                >
                  <span>RESERVE THIS SUITE</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
};
