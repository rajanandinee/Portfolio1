import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Magnet } from './Magnet';

interface LiveProjectButtonProps {
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  href = '#projects',
  onClick,
  className = '',
}) => {
  const sharedClassName = `inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${className}`;

  return (
    <Magnet padding={40} strength={6}>
      {onClick ? (
        <button type="button" onClick={onClick} className={sharedClassName}>
          <span>Live Project</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      ) : (
        <a
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          className={sharedClassName}
        >
          <span>Live Project</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      )}
    </Magnet>
  );
};
