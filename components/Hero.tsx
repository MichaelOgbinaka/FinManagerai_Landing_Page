import React from 'react';
import { Reveal } from './Reveal';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-[85vh] flex items-center justify-center relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Semi-transparent gradient to let cinematic background show through */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-brand-blue-50/40 to-white/60 -z-10"></div>
      
      <div className="max-w-6xl mx-auto text-center z-10 relative">
        <Reveal delay={0.2}>
            <h1 className="text-6xl md:text-8xl font-black text-brand-black leading-tight mb-8 tracking-tight">
            $100K+ Average <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-black via-brand-accent to-brand-black">Annual ROI</span>
            </h1>
        </Reveal>

        <Reveal delay={0.4}>
            <p className="text-xl md:text-2xl text-brand-grey font-medium mb-12 max-w-4xl mx-auto leading-relaxed">
            An AI financial team that works where you already do.
            </p>
        </Reveal>

        <Reveal delay={0.6}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="https://discord.gg/42gCHUfJBG" target="_blank" rel="noopener noreferrer" className="btn-glow btn-glow-teal px-10 py-4 rounded-xl bg-brand-accent text-white font-bold text-lg shadow-xl w-full sm:w-auto text-center">
                Try Atlas on Discord
            </a>
            <a href="#products" className="btn-glow btn-glow-white px-10 py-4 rounded-xl text-brand-black font-bold text-lg w-full sm:w-auto text-center">
                Explore MindVest Compass
            </a>
            </div>
        </Reveal>
      </div>
    </section>
  );
};