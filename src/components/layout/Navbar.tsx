import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import { useSoundEngine } from '../../hooks/useSoundEngine';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isPlaying, toggleSound, playHoverSound, playClickSound } = useSoundEngine();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'ROOMS', path: '/rooms' },
    { name: 'EXPERIENCE', path: '/experience' },
    { name: 'GALLERY', path: '/gallery' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b ${
          scrolled
            ? 'bg-[#F5F3EF]/90 backdrop-blur-md py-4 border-neutral-300'
            : 'bg-transparent py-7 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo - Simple & Bold */}
          <Link
            to="/"
            onClick={playClickSound}
            onMouseEnter={playHoverSound}
            className="group flex flex-col tracking-widest text-[#0A0A0A] uppercase"
            data-cursor="link"
          >
            <span className="font-display text-3xl font-light tracking-[0.25em] leading-none">
              MONOLITH
            </span>
            <span className="font-body text-[9px] tracking-[0.4em] text-neutral-500 mt-1">
              HOTEL & RESIDENCES
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onMouseEnter={playHoverSound}
                  onClick={playClickSound}
                  className={`font-body text-xs tracking-[0.25em] transition-colors duration-300 relative py-1 ${
                    active ? 'text-[#0A0A0A] font-semibold' : 'text-neutral-600 hover:text-[#0A0A0A]'
                  }`}
                  data-cursor="link"
                >
                  {link.name}
                  {active && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#0A0A0A]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-6">
            {/* Sound Toggle */}
            <button
              onClick={() => {
                playClickSound();
                toggleSound();
              }}
              onMouseEnter={playHoverSound}
              className="hidden lg:flex items-center space-x-2 font-body text-[10px] tracking-[0.25em] text-neutral-700 hover:text-black transition-colors uppercase border border-neutral-300 px-3 py-1.5"
              data-cursor="link"
              title="Toggle Ambient Audio"
            >
              {isPlaying ? <Volume2 size={13} /> : <VolumeX size={13} />}
              <span>SOUND: {isPlaying ? 'ON' : 'OFF'}</span>
            </button>

            {/* Book Button */}
            <Link
              to="/book"
              onMouseEnter={playHoverSound}
              onClick={playClickSound}
              className="hidden sm:inline-flex font-body text-xs tracking-[0.25em] bg-[#0A0A0A] text-[#F5F3EF] px-6 py-2.5 uppercase transition-transform hover:scale-105 duration-300 border border-[#0A0A0A]"
              data-cursor="link"
            >
              RESERVE
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden text-[#0A0A0A] p-2"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu Takeover */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-50 bg-[#0A0A0A] text-[#F5F3EF] flex flex-col justify-between p-8 md:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-neutral-800 pb-6">
              <span className="font-display text-2xl tracking-widest">MONOLITH</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#F5F3EF] p-2"
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-col space-y-6 my-auto py-12">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.08 }}
                >
                  <Link
                    to={link.path}
                    onClick={playClickSound}
                    className="font-display text-4xl tracking-wider text-[#F5F3EF] hover:text-neutral-400 uppercase transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-6 border-t border-neutral-800"
              >
                <Link
                  to="/book"
                  onClick={playClickSound}
                  className="inline-block w-full text-center bg-[#F5F3EF] text-[#0A0A0A] py-4 font-body text-sm tracking-[0.25em] uppercase font-semibold"
                >
                  RESERVE YOUR STAY
                </Link>
              </motion.div>
            </div>

            <div className="flex justify-between items-center text-xs tracking-widest text-neutral-500 border-t border-neutral-800 pt-6 font-body">
              <span>MONOLITH HOTEL</span>
              <button onClick={toggleSound} className="uppercase text-neutral-400">
                SOUND: {isPlaying ? 'ON' : 'OFF'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
