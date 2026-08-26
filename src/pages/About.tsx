import React from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { EditorialImage } from '../components/ui/EditorialImage';
import { ArrowButton } from '../components/ui/ArrowButton';
import { MarqueeBanner } from '../components/ui/MarqueeBanner';

export const About: React.FC = () => {
  const materials = [
    { name: 'BLACK BASALT', origin: 'TAMIL NADU QUARRIES', desc: 'Hand-chiseled monolith slabs that absorb heat and create deep shadow lines.' },
    { name: 'RAW TEAK', origin: 'RECLAIMED COASTAL TEAK', desc: 'Warm organic contrast framing all interior living and bath sanctuaries.' },
    { name: 'PLASTER & LIGHT', origin: 'SMOOTH LIME WASH', desc: 'Hand-troweled mineral plaster that changes tone with coastal daylight.' },
    { name: 'BELGIAN GLASS', origin: 'LOW-IRON ACOUSTIC', desc: 'Triple-pane floor-to-ceiling glass providing total sound insulation from surf.' }
  ];

  const team = [
    { role: 'CHIEF ARCHITECT', name: 'KARL ERIKSSON', studio: 'KARLSSEN STUDIO · STOCKHOLM' },
    { role: 'CULINARY DIRECTOR', name: 'ARIS THORNE', studio: 'NÒRA RESTAURANT' },
    { role: 'CURATOR OF STILLNESS', name: 'MAYA CHANDRA', studio: 'ANANDA WELLNESS LAB' }
  ];

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-6">
        {/* Header */}
        <div className="border-b border-neutral-300 pb-12 mb-16">
          <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-3">
            HERITAGE & MONUMENTALITY
          </span>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl uppercase leading-none">
            THE ARCHITECTURE OF STILLNESS
          </h1>
          <p className="font-body text-sm text-neutral-600 max-w-2xl mt-4 leading-relaxed">
            Constructed between 2022 and 2025 on a secluded strip of the Coromandel coastline, L’Édition Monolith stands as a permanent architectural statement against noisy luxury.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center pb-24 border-b border-neutral-300">
          <div className="md:col-span-6">
            <EditorialImage
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600"
              alt="Architectural portal"
              aspectRatio="aspect-[4/5]"
              caption="PORTAL NO. 01 — THE MONOLITHIC PASSAGE"
            />
          </div>

          <div className="md:col-span-6 space-y-6 font-body text-sm text-neutral-700 leading-relaxed">
            <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block">
              ORIGIN & VISION
            </span>
            <h2 className="font-display text-4xl uppercase text-[#0A0A0A] leading-none">
              REMOVING EVERYTHING UNNECESSARY.
            </h2>
            <p>
              "Luxury is not about abundance; it is about the purity of what remains when excess is stripped away." This guiding principle shaped every blueprint of L’Édition.
            </p>
            <p>
              We deliberately avoided standard hotel tropes — gold leaf, polished marble, ornate chandeliers, and synthetic fragrances. In their place, we elevated elemental natural materials: heavy dark granite, natural breeze corridors, and raw linen textures.
            </p>
            <div className="pt-4">
              <ArrowButton text="RESERVE YOUR STAY" to="/book" />
            </div>
          </div>
        </div>

        {/* Materials Archive */}
        <div className="py-20 border-b border-neutral-300">
          <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-3">
            MATERIAL PALETTE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl uppercase mb-12">
            RAW ELEMENTAL COMPOSITION
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {materials.map((mat, i) => (
              <div key={i} className="p-6 border border-neutral-300 bg-neutral-100/50 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs text-neutral-500 block mb-2">0{i + 1} // {mat.origin}</span>
                  <h3 className="font-display text-2xl uppercase mb-3">{mat.name}</h3>
                  <p className="font-body text-xs text-neutral-600 leading-relaxed">{mat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Atelier */}
        <div className="py-24">
          <span className="font-body text-xs tracking-[0.35em] text-neutral-500 uppercase block mb-3">
            CREATIVE DIRECTORS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl uppercase mb-12">
            THE ATELIER TEAM
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="border-t border-neutral-300 pt-6">
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-neutral-500 block">
                  {member.role}
                </span>
                <h3 className="font-display text-3xl uppercase mt-1">{member.name}</h3>
                <span className="font-body text-xs text-neutral-600 mt-2 block">{member.studio}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <MarqueeBanner text="KARLSSEN STUDIO · COPENHAGEN & CHENNAI · 2025" theme="dark" />
    </PageLayout>
  );
};
