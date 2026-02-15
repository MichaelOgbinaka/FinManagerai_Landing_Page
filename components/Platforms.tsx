import React from 'react';
import { Reveal } from './Reveal';

const logos = [
  { src: '/Discord_logo.png', alt: 'Discord', label: 'Discord', live: true, link: 'https://discord.gg/42gCHUfJBG' },
  { src: '/Slack_Logo.png', alt: 'Slack', label: 'Slack', live: false, link: null },
  { src: '/Whatsapp_Logo.png', alt: 'WhatsApp', label: 'WhatsApp', live: false, link: null },
];

export const Platforms: React.FC = () => {
  return (
    <section id="platforms" className="py-20 px-6 relative z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        <Reveal>
          <h2 className="text-5xl md:text-7xl font-black text-brand-black mb-8">We Come to You</h2>
          <p className="text-brand-grey text-xl md:text-3xl font-medium mb-16 max-w-3xl mx-auto">
            Your AI team works inside the platforms you already use.
          </p>
        </Reveal>
      </div>

      <div className="relative w-full overflow-hidden">
        <div
          className="flex items-center gap-24"
          style={{ animation: 'slide-logos 10s linear infinite', width: 'max-content' }}
        >
          {[...logos, ...logos, ...logos, ...logos].map((logo, i) => {
            const inner = (
              <>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className={`w-20 h-20 object-contain transition-all duration-300 group-hover:scale-110 ${!logo.live ? 'opacity-50 group-hover:opacity-80' : ''}`}
                />
                <span className={`text-sm font-bold tracking-wide mt-2 ${logo.live ? 'text-brand-accent' : 'text-brand-grey'}`}>
                  {logo.label}
                  {!logo.live && <span className="ml-1 text-xs opacity-60">(soon)</span>}
                </span>
                {logo.live && (
                  <span className="w-2 h-2 bg-green-400 rounded-full mt-1" />
                )}
              </>
            );

            return logo.link ? (
              <a key={i} href={logo.link} target="_blank" rel="noopener noreferrer"
                className="flex flex-col items-center flex-shrink-0 group cursor-pointer" style={{ textDecoration: 'none' }}>
                {inner}
              </a>
            ) : (
              <div key={i} className="flex flex-col items-center flex-shrink-0 group">
                {inner}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes slide-logos {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
      `}</style>
    </section>
  );
};
