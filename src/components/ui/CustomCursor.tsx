import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState<'default' | 'view' | 'link' | 'hidden'>('default');
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const type = cursorTarget.getAttribute('data-cursor');
        if (type === 'view') {
          setCursorState('view');
          setCursorText('VIEW');
          return;
        } else if (type === 'link' || type === 'button') {
          setCursorState('link');
          setCursorText('');
          return;
        }
      }

      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setCursorState('link');
        setCursorText('');
      } else {
        setCursorState('default');
        setCursorText('');
      }
    };

    const handleMouseLeave = () => setCursorState('hidden');

    window.addEventListener('mousemove', updateMouse);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updateMouse);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (cursorState === 'hidden') return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-50 flex items-center justify-center rounded-full mix-blend-difference hidden md:flex"
      animate={{
        x: position.x - (cursorState === 'view' ? 36 : cursorState === 'link' ? 24 : 6),
        y: position.y - (cursorState === 'view' ? 36 : cursorState === 'link' ? 24 : 6),
        width: cursorState === 'view' ? 72 : cursorState === 'link' ? 48 : 12,
        height: cursorState === 'view' ? 72 : cursorState === 'link' ? 48 : 12,
        backgroundColor: cursorState === 'view' ? '#F5F3EF' : cursorState === 'link' ? 'transparent' : '#F5F3EF',
        border: cursorState === 'link' ? '1px solid #F5F3EF' : 'none'
      }}
      transition={{ type: 'spring', damping: 28, stiffness: 350, mass: 0.3 }}
    >
      {cursorState === 'view' && (
        <span className="font-body text-[10px] tracking-widest text-[#0A0A0A] font-semibold">
          {cursorText}
        </span>
      )}
      {cursorState === 'link' && (
        <span className="text-[#F5F3EF] text-xs">↗</span>
      )}
    </motion.div>
  );
};
