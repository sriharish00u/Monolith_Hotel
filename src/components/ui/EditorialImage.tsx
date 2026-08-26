import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  grayscale?: boolean;
  caption?: string;
  onClick?: () => void;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[4/5]',
  grayscale = true,
  caption,
  onClick
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden bg-neutral-200 group ${aspectRatio} ${className} ${
        onClick ? 'cursor-pointer' : ''
      }`}
      data-cursor="view"
    >
      <motion.img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: loaded ? 1 : 1.1, opacity: loaded ? 1 : 0 }}
        transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
          grayscale ? 'contrast-[1.05] grayscale brightness-95 group-hover:grayscale-0' : ''
        }`}
        loading="lazy"
      />
      
      {/* Editorial overlay line */}
      <div className="absolute inset-0 border border-black/10 pointer-events-none" />

      {caption && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-[#F5F3EF] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="font-body text-xs tracking-wider uppercase">{caption}</p>
        </div>
      )}
    </div>
  );
};
