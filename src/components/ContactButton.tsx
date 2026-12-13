import React from 'react';
import { Magnet } from './Magnet';

interface ContactButtonProps {
  onClick?: () => void;
  href?: string;
  className?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  onClick,
  href = 'mailto:rajanandineerout6370@gmail.com',
  className = '',
}) => {
  const sharedClassName = `contact-btn inline-flex items-center justify-center rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base cursor-pointer select-none transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] ${className}`;

  const sharedStyle: React.CSSProperties = {
    background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
    boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
    outline: '2px solid #FFFFFF',
    outlineOffset: '-3px',
  };

  return (
    <Magnet padding={50} strength={5}>
      {onClick ? (
        <button type="button" onClick={onClick} className={sharedClassName} style={sharedStyle}>
          Contact Me
        </button>
      ) : (
        <a href={href} className={sharedClassName} style={sharedStyle}>
          Contact Me
        </a>
      )}
    </Magnet>
  );
};
