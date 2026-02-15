import React from 'react';
import { Reveal } from './Reveal';

// 3 carousel items — first is Xavier stacked on ogb 300% AMZN
const testimonials = [
  {
    stacked: ['/Testimonial_1.jpeg', '/Testimonial_3.jpeg'],
    alt: 'Saathan Xavier 38% gain + ogb 300% on AMZN',
  },
  {
    stacked: ['/Testimonial_5.jpeg'],
    alt: 'Jason made $300 from bed thanks to Atlas',
  },
  {
    stacked: ['/Testimonial_2.jpeg'],
    alt: 'Iam_noob: this bot is nifty + Michael 353% on MU',
  },
];

export const Testimonials: React.FC = () => {
  const items = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-20 relative z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center px-6 mb-16">
        <Reveal>
          <h2 className="text-5xl md:text-7xl font-black text-brand-black mb-6">
            What Our Customers Are Saying
          </h2>
          <div className="h-2 w-32 bg-brand-accent mx-auto rounded-full" />
        </Reveal>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.98), transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, rgba(255,255,255,0.98), transparent)' }} />

        <div
          className="flex items-start gap-8"
          style={{ animation: 'slide-testimonials 30s linear infinite', width: 'max-content' }}
        >
          {items.map((t, i) => (
            <div
              key={i}
              className="flex-shrink-0 rounded-3xl overflow-hidden shadow-lg flex flex-col"
              style={{ width: '360px' }}
            >
              {t.stacked.map((src, j) => (
                <img
                  key={j}
                  src={src}
                  alt={t.alt}
                  className="w-full h-auto block"
                  style={j > 0 ? { borderTop: '2px solid rgba(0,0,0,0.08)' } : {}}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slide-testimonials {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
      `}</style>
    </section>
  );
};
