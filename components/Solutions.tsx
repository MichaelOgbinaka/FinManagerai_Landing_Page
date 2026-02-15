import React from 'react';
import { Filter, Zap, Layout } from 'lucide-react';
import { Reveal } from './Reveal';
import { FeatureCardProps } from '../types';

const OutcomeCard: React.FC<FeatureCardProps> = ({ title, description, icon }) => (
  <div className="bg-white/80 p-10 rounded-3xl border border-brand-blue-100 hover:border-brand-accent transition-all duration-300 h-full group backdrop-blur-md">
    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 text-brand-accent shadow-sm group-hover:scale-110 transition-transform border border-gray-100">
      {icon}
    </div>
    <h3 className="text-3xl font-extrabold text-brand-black mb-4">{title}</h3>
    <p className="text-brand-grey text-lg font-medium leading-relaxed">{description}</p>
  </div>
);

export const Solutions: React.FC = () => {
  return (
    <section id="outcomes" className="py-20 px-6 relative z-10 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <Reveal>
            <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black text-brand-black mb-6">What Changes</h2>
            <p className="text-brand-grey text-xl md:text-2xl max-w-3xl mx-auto font-medium">We replace noise with clarity.</p>
            </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-10">
            <Reveal delay={0.2}>
                <OutcomeCard
                    title="Signal, not noise."
                    description="AI filters out the 90% so you only see what moves markets."
                    icon={<Filter size={32} />}
                />
            </Reveal>
            <Reveal delay={0.4}>
                <OutcomeCard
                    title="Seconds, not hours."
                    description="Earnings, exposure, and institutional activity, synthesized instantly."
                    icon={<Zap size={32} />}
                />
            </Reveal>
            <Reveal delay={0.6}>
                <OutcomeCard
                    title="One place, not ten tabs."
                    description="Everything you need, inside the platform you already use."
                    icon={<Layout size={32} />}
                />
            </Reveal>
        </div>
      </div>
    </section>
  );
};