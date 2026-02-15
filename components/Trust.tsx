import React from 'react';
import { Reveal } from './Reveal';

export const Trust: React.FC = () => {
  return (
    <section className="py-20 px-6 relative z-10 bg-brand-blue-50 border-t border-brand-blue-100">
      <div className="max-w-5xl mx-auto text-center">
        <Reveal>
            <p className="text-2xl md:text-4xl font-bold text-brand-black leading-tight">
                "Join traders already making smarter decisions with FinManager AI."
            </p>
        </Reveal>
      </div>
    </section>
  );
};