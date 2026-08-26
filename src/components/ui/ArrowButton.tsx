import React from 'react';
import { Link } from 'react-router-dom';
import { useSoundEngine } from '../../hooks/useSoundEngine';

interface ArrowButtonProps {
  text: string;
  to?: string;
  onClick?: () => void;
  variant?: 'dark' | 'light';
  className?: string;
}

export const ArrowButton: React.FC<ArrowButtonProps> = ({
  text,
  to,
  onClick,
  variant = 'dark',
  className = ''
}) => {
  const { playHoverSound, playClickSound } = useSoundEngine();

  const baseStyles = `group inline-flex items-center gap-3 font-body text-xs tracking-[0.25em] uppercase transition-all duration-300 pb-1 border-b ${
    variant === 'dark'
      ? 'text-[#0A0A0A] border-[#0A0A0A] hover:border-black'
      : 'text-[#F5F3EF] border-[#F5F3EF] hover:border-white'
  } ${className}`;

  const content = (
    <>
      <span className="font-medium">{text}</span>
      <span className="inline-block transition-transform duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1">
        →
      </span>
    </>
  );

  const handleClick = () => {
    playClickSound();
    if (onClick) onClick();
  };

  if (to) {
    return (
      <Link
        to={to}
        className={baseStyles}
        data-cursor="link"
        onMouseEnter={playHoverSound}
        onClick={handleClick}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={handleClick}
      onMouseEnter={playHoverSound}
      className={baseStyles}
      data-cursor="link"
    >
      {content}
    </button>
  );
};
