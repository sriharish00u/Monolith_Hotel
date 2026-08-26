import React from 'react';

interface MarqueeBannerProps {
  text: string;
  speed?: number;
  className?: string;
  theme?: 'dark' | 'light';
}

export const MarqueeBanner: React.FC<MarqueeBannerProps> = ({
  text,
  theme = 'light',
  className = ''
}) => {
  const repeatedText = `${text} — ${text} — ${text} — ${text} — `;

  return (
    <div
      className={`overflow-hidden whitespace-nowrap py-6 border-y ${
        theme === 'dark'
          ? 'bg-[#0A0A0A] text-[#F5F3EF] border-neutral-800'
          : 'bg-[#F5F3EF] text-[#0A0A0A] border-neutral-300'
      } ${className}`}
    >
      <div className="animate-marquee inline-block font-display text-4xl sm:text-6xl md:text-8xl tracking-tight">
        <span>{repeatedText}</span>
        <span>{repeatedText}</span>
      </div>
    </div>
  );
};
