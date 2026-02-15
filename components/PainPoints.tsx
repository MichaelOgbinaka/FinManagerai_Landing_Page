import React from 'react';
import { Reveal } from './Reveal';

export const PainPoints: React.FC = () => {
  return (
    <section className="pt-20 px-6 relative z-10 bg-white/40">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black text-brand-black mb-6">The odds are against you.</h2>
            <div className="h-2 w-32 bg-red-500 mx-auto rounded-full"></div>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-10 mb-16">
          <Reveal delay={0.2}>
            <div className="group">
              <div className="overflow-hidden rounded-3xl mb-6">
                <img src="/trading_chart.png" alt="Noisy trading data" className="w-full object-cover object-center group-hover:scale-105 transition-transform duration-500" style={{ height: '420px' }} />
              </div>
              <h3 className="text-3xl font-extrabold text-brand-black px-2">90% of market data is noise.</h3>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="group">
              <div className="overflow-hidden rounded-3xl mb-6">
                <img src="/loss_money.jpg" alt="Trader losing money" className="w-full object-cover object-center group-hover:scale-105 transition-transform duration-500" style={{ height: '420px' }} />
              </div>
              <h3 className="text-3xl font-extrabold text-brand-black px-2">Over $10bn lost in wrong investments and trades.</h3>
            </div>
          </Reveal>
          <Reveal delay={0.6}>
            <div className="group">
              <div className="overflow-hidden rounded-3xl mb-6">
                <img src="/overwhelmed_person.jpg" alt="Information overload" className="w-full object-cover object-center group-hover:scale-105 transition-transform duration-500" style={{ height: '420px' }} />
              </div>
              <h3 className="text-3xl font-extrabold text-brand-black px-2">Information overload causes confusion and mistakes.</h3>
            </div>
          </Reveal>
        </div>

        {/* Bridge text — vertically centered between pain cards and Products tabs */}
        <Reveal>
          <div className="text-center py-20">
            <h3 className="text-5xl md:text-7xl font-black text-brand-black mb-6">
              It doesn't have to be this way.
            </h3>
            <p className="text-brand-grey text-2xl md:text-3xl font-medium max-w-3xl mx-auto">
              That's why we offer two powerful solutions.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
