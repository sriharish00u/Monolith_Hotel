import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSoundEngine } from '../../hooks/useSoundEngine';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { playHoverSound, playClickSound, playSubmitSound } = useSoundEngine();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      playSubmitSound();
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#0A0A0A] text-[#F5F3EF] border-t border-neutral-800 pt-20 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-800">
        {/* Editorial Heading Column */}
        <div className="md:col-span-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-[#F5F3EF] leading-none mb-6">
              MONOLITH
            </h2>
            <p className="font-body text-sm text-neutral-400 max-w-md leading-relaxed">
              An architectural retreat. High-fashion restraint, raw black granite, and quiet luxury.
            </p>
          </div>

          <div className="mt-12">
            <span className="font-body text-[10px] tracking-[0.35em] text-neutral-500 uppercase block mb-3">
              JOURNAL SUBSCRIPTION
            </span>
            {subscribed ? (
              <p className="font-body text-xs text-emerald-400 tracking-wider">
                ✓ THANK YOU. YOU ARE NOW ENROLLED IN OUR PRIVATE DISPATCHES.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex max-w-sm border-b border-neutral-700 pb-2">
                <input
                  type="email"
                  placeholder="ENTER YOUR EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent font-body text-xs text-[#F5F3EF] placeholder-neutral-600 focus:outline-none flex-grow tracking-wider uppercase"
                  required
                />
                <button
                  type="submit"
                  onMouseEnter={playHoverSound}
                  className="font-body text-xs tracking-widest text-[#F5F3EF] hover:text-white uppercase ml-4"
                  data-cursor="link"
                >
                  JOIN →
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Navigation Column 1 */}
        <div className="md:col-span-3 flex flex-col space-y-4 font-body text-xs tracking-[0.25em] text-neutral-400 uppercase">
          <span className="text-[#F5F3EF] font-medium mb-2 tracking-[0.3em]">NAVIGATION</span>
          <Link to="/" onMouseEnter={playHoverSound} onClick={playClickSound} className="hover:text-white transition-colors">HOME</Link>
          <Link to="/rooms" onMouseEnter={playHoverSound} onClick={playClickSound} className="hover:text-white transition-colors">SUITES & VILLAS</Link>
          <Link to="/experience" onMouseEnter={playHoverSound} onClick={playClickSound} className="hover:text-white transition-colors">THERMAL SPA & DINING</Link>
          <Link to="/gallery" onMouseEnter={playHoverSound} onClick={playClickSound} className="hover:text-white transition-colors">EDITORIAL GALLERY</Link>
          <Link to="/about" onMouseEnter={playHoverSound} onClick={playClickSound} className="hover:text-white transition-colors">ARCHITECTURE & STORY</Link>
          <Link to="/contact" onMouseEnter={playHoverSound} onClick={playClickSound} className="hover:text-white transition-colors">CONTACT & CONCIERGE</Link>
          <Link to="/book" onMouseEnter={playHoverSound} onClick={playClickSound} className="hover:text-white transition-colors text-white font-semibold pt-2">RESERVE STAY →</Link>
        </div>

        {/* Navigation Column 2 */}
        <div className="md:col-span-3 flex flex-col justify-between font-body text-xs text-neutral-400 space-y-6">
          <div>
            <span className="text-[#F5F3EF] font-medium mb-4 tracking-[0.3em] uppercase block">LOCATION</span>
            <p className="leading-relaxed">
              Ukkadam Sector, Beachfront<br />
              Coimbatore, Tamil Nadu 641001<br />
              India
            </p>
            <p className="mt-2 text-neutral-500 font-mono text-[11px]">
              10.9934° N, 76.9602° E
            </p>
          </div>

          <div>
            <span className="text-[#F5F3EF] font-medium mb-2 tracking-[0.3em] uppercase block">INQUIRIES</span>
            <p className="hover:text-white transition-colors">concierge@monolithhotel.com</p>
            <p className="hover:text-white transition-colors">+91 422 8920 4000</p>
          </div>
        </div>
      </div>

      {/* Footer Bottom Metadata Bar */}
      <div className="max-w-7xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-between font-body text-[10px] tracking-[0.25em] text-neutral-500 uppercase gap-4">
        <span>© {new Date().getFullYear()} MONOLITH HOTEL. ALL RIGHTS RESERVED.</span>
        <div className="flex space-x-6">
          <span className="hover:text-neutral-300 cursor-pointer" onMouseEnter={playHoverSound}>PRIVACY</span>
          <span className="hover:text-neutral-300 cursor-pointer" onMouseEnter={playHoverSound}>TERMS</span>
          <span className="hover:text-neutral-300 cursor-pointer" onMouseEnter={playHoverSound}>INSTAGRAM</span>
          <span className="hover:text-neutral-300 cursor-pointer" onMouseEnter={playHoverSound}>PRESS</span>
        </div>
      </div>
    </footer>
  );
};
