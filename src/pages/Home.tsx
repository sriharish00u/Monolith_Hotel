import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { ArrowButton } from '../components/ui/ArrowButton';
import { EditorialImage } from '../components/ui/EditorialImage';
import { MarqueeBanner } from '../components/ui/MarqueeBanner';
import { ROOMS_DATA, EXPERIENCES_DATA, GALLERY_DATA, PRESS_DATA } from '../data/hotelData';

export const Home: React.FC = () => {
  return (
    <PageLayout>
      {/* SECTION 1: Massive Editorial Hero */}
      <section className="relative px-6 md:px-12 pt-4 pb-20 max-w-7xl mx-auto">
        <div className="flex flex-col justify-between min-h-[75vh]">
          {/* Top Metadata */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center font-body text-xs tracking-[0.3em] uppercase text-neutral-500 border-b border-neutral-300 pb-4 mb-10">
            <span>VOLUME I — ARCHITECTURAL ARCHIVE</span>
            <span className="mt-2 sm:mt-0 font-mono text-[11px]">COIMBATORE UKKADAM · 10.9934° N</span>
          </div>

          {/* Giant Typographic Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="my-auto"
          >
            <h1 className="font-display text-5xl sm:text-7xl md:text-9xl text-[#0A0A0A] leading-[0.88] tracking-tighter uppercase max-w-6xl">
              STAY SOMEWHERE <br />
              <span className="italic font-light text-neutral-800">UNFORGETTABLE.</span>
            </h1>
          </motion.div>

          {/* Hero Bottom Bar */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-12">
            <div className="md:col-span-6 font-body text-sm text-neutral-700 leading-relaxed uppercase tracking-wider">
              A boutique architectural monolith carved into raw black stone. 
              Restrained luxury, basalt silence, and high-fashion stillness.
            </div>
            <div className="md:col-span-6 flex justify-start md:justify-end items-center space-x-8">
              <ArrowButton text="EXPLORE SUITES" to="/rooms" />
              <ArrowButton text="RESERVE STAY" to="/book" variant="dark" />
            </div>
          </div>
        </div>

        {/* Hero Edge-to-Edge Image Wipe Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mt-16 relative"
        >
          <EditorialImage
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
            alt="Monolith Facade"
            aspectRatio="aspect-[21/9]"
            caption="THE MAIN MONOLITH PORTAL — ARCHITECTURAL ARCHIVE"
          />
        </motion.div>
      </section>

      {/* SECTION 2: Infinite Marquee Banner */}
      <MarqueeBanner text="MONOLITH — ARCHITECTURAL RETREAT — HOTEL & RESIDENCES" />

      {/* SECTION 3: The Narrative & Architectural Philosophy */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-b border-neutral-300">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-4">
              01 // THE PHILOSOPHY
            </span>
            <h2 className="font-display text-4xl md:text-5xl uppercase leading-none">
              A MONUMENT TO STILLNESS.
            </h2>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 font-body text-sm text-neutral-700 leading-relaxed">
            <p>
              MONOLITH was conceived not as a traditional luxury hotel, but as a living editorial portfolio. 
              Designed by celebrated Scandinavian minimalist atelier Karlssen Studio, every angle relies on high-contrast proportion, natural shade angles, and single-origin black granite.
            </p>
            <p>
              Here, true luxury is redefined: zero synthetic ornament, zero artificial soundscapes. Only rhythmic water against hand-chiseled volcanic stone, bespoke linen bedding, and curated organic gastronomy.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: Featured Signature Suites */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-b border-neutral-300">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-3">
              02 // PRIVATE RESIDENCES
            </span>
            <h2 className="font-display text-4xl sm:text-6xl uppercase leading-none">
              FEATURED SUITES & VILLAS
            </h2>
          </div>
          <div className="mt-6 md:mt-0">
            <ArrowButton text="VIEW ALL ACCOMMODATIONS" to="/rooms" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ROOMS_DATA.slice(0, 3).map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="flex flex-col group border-b border-neutral-300 pb-6"
            >
              <EditorialImage src={room.primaryImage} alt={room.name} aspectRatio="aspect-[4/5]" />
              <div className="mt-6 flex justify-between items-baseline font-body text-xs text-neutral-500 uppercase tracking-wider">
                <span>{room.category} · {room.sizeSqM} M²</span>
                <span className="font-mono text-black font-semibold">${room.pricePerNight} / NIGHT</span>
              </div>
              <h3 className="font-display text-2xl uppercase mt-2 group-hover:underline decoration-1 underline-offset-4">
                {room.name}
              </h3>
              <p className="font-body text-xs text-neutral-600 mt-2 line-clamp-2 leading-relaxed">
                {room.description}
              </p>
              <div className="mt-6">
                <ArrowButton text="EXPLORE RESIDENCE" to={`/rooms`} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 5: The Experiences (Split Editorial Layout) */}
      <section className="py-24 bg-[#0A0A0A] text-[#F5F3EF] px-6 md:px-12 my-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-16 border-b border-neutral-800 pb-8">
            <div>
              <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-3">
                03 // CURATED RITUALS
              </span>
              <h2 className="font-display text-4xl sm:text-6xl uppercase leading-none">
                SPA, GASTRONOMY & VOYAGES
              </h2>
            </div>
            <div className="mt-6 md:mt-0">
              <ArrowButton text="DISCOVER EXPERIENCES" to="/experience" variant="light" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {EXPERIENCES_DATA.slice(0, 2).map((exp) => (
              <div key={exp.id} className="group">
                <EditorialImage src={exp.image} alt={exp.title} aspectRatio="aspect-[16/10]" grayscale={false} />
                <div className="mt-6">
                  <span className="font-body text-[10px] tracking-[0.3em] uppercase text-neutral-400">
                    {exp.category} — {exp.timing}
                  </span>
                  <h3 className="font-display text-3xl uppercase text-[#F5F3EF] mt-1">
                    {exp.title}
                  </h3>
                  <p className="font-body text-xs text-neutral-400 mt-2 leading-relaxed max-w-lg">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Accolades & Global Press Quotes */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-b border-neutral-300">
        <div className="text-center mb-12">
          <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase">
            GLOBAL CRITICAL ACCLAIM
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRESS_DATA.map((press) => (
            <div key={press.id} className="p-8 border border-neutral-300 flex flex-col justify-between">
              <p className="font-display text-xl leading-snug uppercase mb-8">
                "{press.quote}"
              </p>
              <div>
                <span className="font-body text-xs tracking-[0.25em] font-semibold block uppercase">
                  {press.publication}
                </span>
                <span className="font-body text-[10px] tracking-[0.2em] text-neutral-500 uppercase">
                  {press.author} · {press.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: Editorial Gallery Teaser Grid */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
          <div>
            <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-3">
              04 // VISUAL ARCHIVE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase leading-none">
              PHOTOGRAPHIC ESSAYS
            </h2>
          </div>
          <div className="mt-4 sm:mt-0">
            <ArrowButton text="FULL GALLERY" to="/gallery" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_DATA.slice(0, 4).map((item) => (
            <Link key={item.id} to="/gallery">
              <EditorialImage src={item.image} alt={item.title} aspectRatio="aspect-[3/4]" caption={item.title} />
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 8: Final Reservation Banner */}
      <section className="bg-[#0A0A0A] text-[#F5F3EF] py-28 px-6 text-center border-t border-neutral-800">
        <div className="max-w-4xl mx-auto">
          <span className="font-body text-xs tracking-[0.35em] text-neutral-400 uppercase block mb-4">
            BESPOKE RESERVATIONS
          </span>
          <h2 className="font-display text-5xl sm:text-7xl uppercase leading-tight mb-8">
            YOUR ARCHITECTURAL SANCTUARY AWAITS.
          </h2>
          <Link
            to="/book"
            className="inline-block bg-[#F5F3EF] text-[#0A0A0A] font-body text-xs tracking-[0.3em] uppercase font-semibold px-10 py-5 hover:bg-white transition-transform hover:scale-105 duration-300"
            data-cursor="link"
          >
            RESERVE YOUR STAY NOW →
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};
