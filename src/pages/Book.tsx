import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageLayout } from '../components/layout/PageLayout';
import { ROOMS_DATA, saveBookingToStorage } from '../data/hotelData';
import type { BookingRecord } from '../data/hotelData';
import { useSoundEngine } from '../hooks/useSoundEngine';
import { Check, Calendar, User, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

export const Book: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialRoomId = searchParams.get('roomId') || ROOMS_DATA[0].id;
  const { playHoverSound, playClickSound, playSubmitSound } = useSoundEngine();

  const [step, setStep] = useState<number>(1);

  // Form states
  const today = new Date().toISOString().split('T')[0];
  const tomorrowDate = new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrowDate);
  const [guests, setGuests] = useState(2);
  const [selectedRoomId, setSelectedRoomId] = useState(initialRoomId);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [pillowPref, setPillowPref] = useState('ORGANIC GOOSE DOWN');
  const [specialRequests, setSpecialRequests] = useState('');

  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  const selectedRoom = ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[0];

  // Calculate nights
  const nights = Math.max(
    1,
    Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 3600 * 24))
  );

  const addonsList = [
    { id: 'chauffeur', name: 'AIRPORT CHAUFFEUR TRANSFER', price: 150 },
    { id: 'tasting-menu', name: 'NÒRA 12-COURSE DINNER FOR TWO', price: 440 },
    { id: 'thermal-spa', name: 'SUBTERRANEAN THERMAL SPA DAY PASS', price: 120 },
    { id: 'yacht-dawn', name: 'TEAK YACHT EXCURSION', price: 450 }
  ];

  const addonsTotal = selectedAddons.reduce((acc, addonId) => {
    const item = addonsList.find((a) => a.id === addonId);
    return acc + (item ? item.price : 0);
  }, 0);

  const roomTotal = selectedRoom.pricePerNight * nights;
  const grandTotal = roomTotal + addonsTotal;

  const toggleAddon = (id: string) => {
    playClickSound();
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSubmitSound();
    const result = saveBookingToStorage({
      checkIn,
      checkOut,
      guests,
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      totalPrice: grandTotal,
      addons: selectedAddons.map((id) => addonsList.find((a) => a.id === id)?.name || id),
      guestName,
      guestEmail,
      guestPhone,
      specialRequests: `Pillow: ${pillowPref}. ${specialRequests}`
    });
    setConfirmedBooking(result);
    setStep(5);
  };

  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-6 pb-24">
        {/* Page Header */}
        <div className="border-b border-neutral-300 pb-8 mb-12">
          <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-2">
            RESERVATION PORTAL
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase leading-none">
            RESERVE YOUR SANCTUARY
          </h1>

          {/* Stepper Bar */}
          {step < 5 && (
            <div className="flex flex-wrap items-center justify-between mt-8 pt-6 border-t border-neutral-200 font-body text-xs tracking-widest text-neutral-500 uppercase gap-4">
              <span className={step >= 1 ? 'text-black font-semibold' : ''}>01 // DATES & GUESTS</span>
              <span>→</span>
              <span className={step >= 2 ? 'text-black font-semibold' : ''}>02 // RESIDENCE</span>
              <span>→</span>
              <span className={step >= 3 ? 'text-black font-semibold' : ''}>03 // ADD-ONS</span>
              <span>→</span>
              <span className={step >= 4 ? 'text-black font-semibold' : ''}>04 // GUEST DETAILS</span>
            </div>
          )}
        </div>

        {/* STEP 1: Dates & Guests */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl uppercase">SELECT DATES OF STAY</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-body text-xs">
                <div>
                  <label className="block tracking-wider uppercase text-neutral-600 mb-2 font-medium flex items-center">
                    <Calendar size={14} className="mr-2 text-black" /> CHECK-IN DATE
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    min={today}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block tracking-wider uppercase text-neutral-600 mb-2 font-medium flex items-center font-body text-xs">
                    <Calendar size={14} className="mr-2 text-black" /> CHECK-OUT DATE
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="block tracking-wider uppercase text-neutral-600 mb-2 font-medium flex items-center font-body text-xs">
                  <User size={14} className="mr-2 text-black" /> NUMBER OF GUESTS
                </label>
                <div className="flex space-x-4">
                  {[1, 2, 3, 4].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setGuests(num);
                      }}
                      onMouseEnter={playHoverSound}
                      className={`flex-1 py-4 border font-body text-xs uppercase transition-colors ${
                        guests === num
                          ? 'bg-[#0A0A0A] text-[#F5F3EF] border-black font-semibold'
                          : 'bg-white text-neutral-800 border-neutral-300 hover:border-black'
                      }`}
                    >
                      {num} {num === 1 ? 'GUEST' : 'GUESTS'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-neutral-300 flex justify-end">
                <button
                  onClick={() => {
                    playClickSound();
                    setStep(2);
                  }}
                  onMouseEnter={playHoverSound}
                  className="bg-[#0A0A0A] text-[#F5F3EF] font-body text-xs tracking-[0.25em] uppercase px-8 py-4 hover:bg-neutral-800 transition-colors flex items-center gap-3"
                  data-cursor="link"
                >
                  <span>CONTINUE TO RESIDENCES</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-5 bg-neutral-100 p-8 border border-neutral-300 flex flex-col justify-between font-body text-xs">
              <div>
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-neutral-500 block mb-4">
                  STAY SUMMARY
                </span>
                <div className="space-y-4 border-b border-neutral-300 pb-6">
                  <div className="flex justify-between">
                    <span className="text-neutral-600 uppercase">CHECK-IN</span>
                    <span className="font-semibold uppercase">{checkIn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 uppercase">CHECK-OUT</span>
                    <span className="font-semibold uppercase">{checkOut}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 uppercase">DURATION</span>
                    <span className="font-semibold uppercase">{nights} {nights === 1 ? 'NIGHT' : 'NIGHTS'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 uppercase">GUESTS</span>
                    <span className="font-semibold uppercase">{guests} GUESTS</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <span className="text-neutral-500 text-[10px] tracking-widest block uppercase">LOCATION</span>
                <span className="font-display text-xl uppercase block mt-1">MONOLITH HOTEL</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 2: Room Selection */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-display text-3xl uppercase">SELECT RESIDENCE ({nights} NIGHTS)</h2>
              <button
                onClick={() => setStep(1)}
                className="font-body text-xs text-neutral-600 hover:text-black flex items-center gap-1 uppercase tracking-widest"
              >
                <ArrowLeft size={14} /> EDIT DATES
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ROOMS_DATA.map((room) => (
                <div
                  key={room.id}
                  onClick={() => {
                    playClickSound();
                    setSelectedRoomId(room.id);
                  }}
                  onMouseEnter={playHoverSound}
                  className={`p-6 border transition-all cursor-pointer flex flex-col justify-between ${
                    selectedRoomId === room.id
                      ? 'bg-[#0A0A0A] text-[#F5F3EF] border-black shadow-xl scale-[1.01]'
                      : 'bg-white text-black border-neutral-300 hover:border-black'
                  }`}
                  data-cursor="link"
                >
                  <div>
                    <img
                      src={room.primaryImage}
                      alt={room.name}
                      className="w-full h-48 object-cover grayscale contrast-105 mb-4"
                    />
                    <div className="flex justify-between items-baseline">
                      <span className="font-body text-[10px] tracking-[0.25em] uppercase text-neutral-400">
                        {room.category} · {room.sizeSqM} M²
                      </span>
                      <span className="font-mono text-sm font-semibold">${room.pricePerNight} / NIGHT</span>
                    </div>
                    <h3 className="font-display text-2xl uppercase mt-1">{room.name}</h3>
                    <p className="font-body text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                      {room.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-700/40 flex justify-between items-center">
                    <span className="font-mono text-xs">TOTAL ({nights} NIGHTS): ${room.pricePerNight * nights}</span>
                    <span className={`font-body text-xs tracking-widest uppercase font-semibold ${selectedRoomId === room.id ? 'text-white' : 'text-black'}`}>
                      {selectedRoomId === room.id ? '✓ SELECTED' : 'SELECT RESIDENCE →'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-neutral-300 flex justify-between items-center">
              <button
                onClick={() => {
                  playClickSound();
                  setStep(1);
                }}
                onMouseEnter={playHoverSound}
                className="font-body text-xs tracking-widest uppercase border border-neutral-300 px-6 py-3 hover:border-black"
              >
                ← BACK
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  setStep(3);
                }}
                onMouseEnter={playHoverSound}
                className="bg-[#0A0A0A] text-[#F5F3EF] font-body text-xs tracking-[0.25em] uppercase px-8 py-4 hover:bg-neutral-800 transition-colors flex items-center gap-3"
                data-cursor="link"
              >
                <span>CONTINUE TO BESPOKE ADD-ONS</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: Add-ons */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-display text-3xl uppercase">BESPOKE EXPERIENCE ADD-ONS</h2>
              <span className="font-body text-xs text-neutral-500 uppercase tracking-widest">OPTIONAL SERVICES</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addonsList.map((addon) => {
                const isChecked = selectedAddons.includes(addon.id);
                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    onMouseEnter={playHoverSound}
                    className={`p-6 border transition-all cursor-pointer flex justify-between items-center ${
                      isChecked
                        ? 'bg-[#0A0A0A] text-[#F5F3EF] border-black'
                        : 'bg-white text-black border-neutral-300 hover:border-black'
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-lg uppercase">{addon.name}</h3>
                      <span className="font-mono text-xs opacity-75">+${addon.price} USD</span>
                    </div>
                    <div className={`w-6 h-6 border flex items-center justify-center ${isChecked ? 'bg-white text-black border-white' : 'border-neutral-400'}`}>
                      {isChecked && <Check size={14} />}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-6 border-t border-neutral-300 flex justify-between items-center">
              <button
                onClick={() => setStep(2)}
                onMouseEnter={playHoverSound}
                className="font-body text-xs tracking-widest uppercase border border-neutral-300 px-6 py-3 hover:border-black"
              >
                ← BACK TO RESIDENCES
              </button>
              <button
                onClick={() => setStep(4)}
                onMouseEnter={playHoverSound}
                className="bg-[#0A0A0A] text-[#F5F3EF] font-body text-xs tracking-[0.25em] uppercase px-8 py-4 hover:bg-neutral-800 transition-colors flex items-center gap-3"
                data-cursor="link"
              >
                <span>CONTINUE TO GUEST DETAILS</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: Guest Details Form */}
        {step === 4 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl uppercase mb-6">GUEST INFORMATION</h2>

              <form onSubmit={handleFinalSubmit} className="space-y-6 font-body text-xs">
                <div>
                  <label className="block tracking-wider uppercase text-neutral-600 mb-2">PRIMARY GUEST FULL NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="ALEXANDER VANCE"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block tracking-wider uppercase text-neutral-600 mb-2">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      required
                      placeholder="A.VANCE@DOMAIN.COM"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase"
                    />
                  </div>
                  <div>
                    <label className="block tracking-wider uppercase text-neutral-600 mb-2">PHONE NUMBER</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 019-2834"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label className="block tracking-wider uppercase text-neutral-600 mb-2">PILLOW MENU PREFERENCE</label>
                  <select
                    value={pillowPref}
                    onChange={(e) => setPillowPref(e.target.value)}
                    className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase tracking-wider"
                  >
                    <option value="ORGANIC GOOSE DOWN">ORGANIC GOOSE DOWN</option>
                    <option value="HYPOALLERGENIC MEMORY FOAM">HYPOALLERGENIC MEMORY FOAM</option>
                    <option value="NATURAL BUCKWHEAT & SILK">NATURAL BUCKWHEAT & SILK</option>
                  </select>
                </div>

                <div>
                  <label className="block tracking-wider uppercase text-neutral-600 mb-2">SPECIAL REQUESTS / ARRIVAL TIME</label>
                  <textarea
                    rows={3}
                    placeholder="E.G. EARLY ARRIVAL AT 14:00, PRIVATE BUTLER DIETARY REQUIREMENT..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full bg-white border border-neutral-300 p-4 text-black focus:outline-none focus:border-black uppercase resize-none leading-relaxed"
                  />
                </div>

                <div className="pt-6 border-t border-neutral-300 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    onMouseEnter={playHoverSound}
                    className="font-body text-xs tracking-widest uppercase border border-neutral-300 px-6 py-3 hover:border-black"
                  >
                    ← BACK
                  </button>
                  <button
                    type="submit"
                    onMouseEnter={playHoverSound}
                    className="bg-[#0A0A0A] text-[#F5F3EF] font-body text-xs tracking-[0.25em] uppercase px-10 py-5 hover:bg-neutral-800 transition-colors font-semibold"
                    data-cursor="link"
                  >
                    CONFIRM & COMPLETE RESERVATION →
                  </button>
                </div>
              </form>
            </div>

            {/* Price Itemization Sidebar */}
            <div className="lg:col-span-5 bg-neutral-100 p-8 border border-neutral-300 font-body text-xs space-y-6 flex flex-col justify-between">
              <div>
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-neutral-500 block mb-4">
                  ITEMIZED BREAKDOWN
                </span>

                <div className="space-y-3 border-b border-neutral-300 pb-6">
                  <div className="flex justify-between font-semibold">
                    <span>{selectedRoom.name}</span>
                    <span className="font-mono">${roomTotal}</span>
                  </div>
                  <div className="flex justify-between text-neutral-500 text-[11px]">
                    <span>{nights} NIGHTS × ${selectedRoom.pricePerNight}</span>
                  </div>

                  {selectedAddons.length > 0 && (
                    <div className="pt-4 border-t border-neutral-200 space-y-2">
                      <span className="text-neutral-600 block font-medium">ADD-ON RITUALS:</span>
                      {selectedAddons.map((id) => {
                        const item = addonsList.find((a) => a.id === id);
                        return (
                          <div key={id} className="flex justify-between text-neutral-600">
                            <span>{item?.name}</span>
                            <span className="font-mono">${item?.price}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline pt-4 font-mono">
                  <span className="font-body text-xs tracking-widest uppercase font-semibold">TOTAL DUE AT CHECK-IN:</span>
                  <span className="text-2xl font-bold">${grandTotal} USD</span>
                </div>
                <p className="text-[10px] text-neutral-500 mt-2 uppercase tracking-wider">
                  INCLUDES ALL LOCAL TAXES, DEDICATED BUTLER & DAILY BREAKFAST.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 5: Instant Booking Confirmation Pass */}
        {step === 5 && confirmedBooking && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-[#0A0A0A] text-[#F5F3EF] p-8 md:p-12 border border-neutral-800 shadow-2xl text-center space-y-8"
          >
            <div className="w-16 h-16 bg-[#F5F3EF] text-[#0A0A0A] rounded-full flex items-center justify-center mx-auto">
              <ShieldCheck size={32} />
            </div>

            <div>
              <span className="font-body text-[10px] tracking-[0.35em] text-neutral-400 uppercase block mb-2">
                RESERVATION CONFIRMED
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase">
                PASSPORT TO STILLNESS
              </h2>
              <span className="font-mono text-lg text-emerald-400 font-semibold mt-2 block tracking-widest">
                BOOKING REF: {confirmedBooking.id}
              </span>
            </div>

            {/* Confirmation Pass Card */}
            <div className="bg-neutral-900 border border-neutral-800 p-6 text-left font-body text-xs space-y-4">
              <div className="grid grid-cols-2 gap-4 border-b border-neutral-800 pb-4">
                <div>
                  <span className="text-neutral-500 text-[10px] tracking-widest uppercase block">GUEST</span>
                  <span className="font-semibold text-white uppercase">{confirmedBooking.guestName}</span>
                </div>
                <div>
                  <span className="text-neutral-500 text-[10px] tracking-widest uppercase block">RESIDENCE</span>
                  <span className="font-semibold text-white uppercase">{confirmedBooking.roomName}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-b border-neutral-800 pb-4">
                <div>
                  <span className="text-neutral-500 text-[10px] tracking-widest uppercase block">CHECK-IN</span>
                  <span className="text-white font-mono">{confirmedBooking.checkIn}</span>
                </div>
                <div>
                  <span className="text-neutral-500 text-[10px] tracking-widest uppercase block">CHECK-OUT</span>
                  <span className="text-white font-mono">{confirmedBooking.checkOut}</span>
                </div>
                <div>
                  <span className="text-neutral-500 text-[10px] tracking-widest uppercase block">GUESTS</span>
                  <span className="text-white font-semibold">{confirmedBooking.guests}</span>
                </div>
              </div>

              {confirmedBooking.addons.length > 0 && (
                <div className="border-b border-neutral-800 pb-4">
                  <span className="text-neutral-500 text-[10px] tracking-widest uppercase block mb-1">INCLUDED RITUALS</span>
                  <ul className="text-neutral-300 space-y-1 text-[11px]">
                    {confirmedBooking.addons.map((a, i) => (
                      <li key={i}>• {a}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex justify-between items-baseline pt-2">
                <span className="text-neutral-400 uppercase text-[10px] tracking-widest">TOTAL AMOUNT</span>
                <span className="font-mono text-xl text-white font-bold">${confirmedBooking.totalPrice} USD</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center font-body text-xs tracking-widest uppercase">
              <button
                onClick={() => window.print()}
                onMouseEnter={playHoverSound}
                className="bg-[#F5F3EF] text-[#0A0A0A] px-6 py-3 font-semibold hover:bg-white"
              >
                PRINT / SAVE RESERVATION PASS
              </button>
              <Link
                to="/"
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="border border-neutral-700 text-neutral-300 px-6 py-3 hover:text-white hover:border-white"
              >
                RETURN TO HOMEPAGE →
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </PageLayout>
  );
};
