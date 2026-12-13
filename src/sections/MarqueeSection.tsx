import React, { useEffect, useRef, useState } from 'react';

const MARQUEE_IMAGES = [
  '/marquee/slide-01.jpg',
  '/marquee/slide-02.jpg',
  '/marquee/slide-03.jpg',
  '/marquee/slide-04.jpg',
  '/marquee/slide-05.jpg',
  '/marquee/slide-06.jpg',
  '/marquee/slide-07.jpg',
  '/marquee/slide-08.jpg',
  '/marquee/slide-09.jpg',
  '/marquee/slide-10.jpg',
  '/marquee/slide-11.jpg',
  '/marquee/slide-12.jpg',
  '/marquee/slide-13.jpg',
  '/marquee/slide-14.jpg',
  '/marquee/slide-15.jpg',
  '/marquee/slide-16.jpg',
  '/marquee/slide-17.jpg',
  '/marquee/slide-18.jpg',
];

const ROW_1_BASE = MARQUEE_IMAGES.slice(0, 9);
const ROW_2_BASE = MARQUEE_IMAGES.slice(9);

const ROW_1 = [...ROW_1_BASE, ...ROW_1_BASE, ...ROW_1_BASE];
const ROW_2 = [...ROW_2_BASE, ...ROW_2_BASE, ...ROW_2_BASE];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const updateOffset = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    updateOffset();
    window.addEventListener('scroll', updateOffset, { passive: true });
    window.addEventListener('resize', updateOffset, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOffset);
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div className="flex justify-center">
          <div
            className="flex gap-3 shrink-0"
            style={{
              transform: `translateX(${offset - 200}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_1.map((src, idx) => (
              <img
                key={`row1-${idx}`}
                src={src}
                alt={`Engineering journey highlight ${idx + 1}`}
                loading="lazy"
                className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div className="flex justify-center">
          <div
            className="flex gap-3 shrink-0"
            style={{
              transform: `translateX(${-(offset - 200)}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_2.map((src, idx) => (
              <img
                key={`row2-${idx}`}
                src={src}
                alt={`Engineering journey highlight ${idx + 10}`}
                loading="lazy"
                className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
