import React from 'react';
import { Reveal } from './Reveal';

interface Bullet { heading: string; body: string; }

const mindvestBullets: Bullet[] = [
  { heading: "Cut Costs by $500+/Month",      body: "AI identifies hidden expenses and optimization opportunities automatically." },
  { heading: "Save 8+ Hours Monthly",          body: "AI handles financial research and analysis to give you instant answers." },
  { heading: "Reach Goals 40% Faster",         body: "Personalized recommendations accelerate retirement, savings and investing goals." },
  { heading: "Reduce Financial Stress by 60%", body: "Instant complete picture means less anxiety and more family time." },
];

const atlasBullets: Bullet[] = [
  { heading: "Cuts Through the Noise",             body: "Atlas filters 90% of irrelevant market data so you only act on signals that matter." },
  { heading: "Spots Opportunities Automatically",  body: "Open interest, volume, market maker flow, and technical indicators explained by AI." },
  { heading: "Manages Risk for You",               body: "Take profits at the right time. Cut losses before they hurt. Atlas watches your positions." },
  { heading: "Works Where You Already Are",        body: "No new apps. Atlas lives inside Discord, delivering insights right where you hang out." },
];

const BulletList: React.FC<{ bullets: Bullet[]; accent: boolean }> = ({ bullets, accent }) => (
  <ul className="space-y-5 mb-10">
    {bullets.map((b, i) => (
      <li key={i}>
        <div className="flex items-start gap-3 mb-1">
          <span
            className={`mt-1 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold ${accent ? 'bg-brand-accent' : 'bg-brand-black'}`}
            style={{ minWidth: '1.25rem' }}
          >✓</span>
          <span className="font-bold text-brand-black text-xl">{b.heading}</span>
        </div>
        <p className="text-brand-grey font-medium text-lg leading-relaxed pl-8">{b.body}</p>
      </li>
    ))}
  </ul>
);

export const Products: React.FC = () => {
  return (
    <section id="products" className="pb-20 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          style={{ alignItems: 'stretch' }}
        >

          {/* ── MindVest Compass card ── */}
          <Reveal delay={0.2}>
            <div
              className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 flex flex-col"
              style={{ height: '100%' }}
            >
              <h3 className="text-3xl md:text-4xl font-black text-brand-black text-center mb-8">MindVest Compass</h3>
              <h4 className="text-2xl md:text-3xl font-bold mb-8 text-brand-dark">Your AI Personal Financial Assistant.</h4>
              <BulletList bullets={mindvestBullets} accent={false} />
              <div className="rounded-2xl overflow-hidden mb-8">
                <img src="/MindVest.jpg" alt="MindVest Compass preview" className="w-full h-auto block" />
              </div>
              <div style={{ flexGrow: 1 }} />
              {/* White outline button — matches Hero style */}
              <a
                href="https://www.mind-vest.io/"
                target="_blank" rel="noopener noreferrer"
                className="btn-glow btn-glow-white w-full py-4 rounded-xl text-brand-black font-bold text-lg flex items-center justify-center"
              >
                Try MindVest Compass
              </a>
            </div>
          </Reveal>

          {/* ── Atlas card ── */}
          <Reveal delay={0.4}>
            <div
              className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 flex flex-col"
              style={{ height: '100%' }}
            >
              <h3 className="text-3xl md:text-4xl font-black text-brand-black text-center mb-8">MindVest Atlas</h3>
              <h4 className="text-2xl md:text-3xl font-bold mb-8 text-brand-dark">Your AI Technical Analyst. In your Discord.</h4>
              <BulletList bullets={atlasBullets} accent={true} />
              <div className="rounded-2xl overflow-hidden mb-8">
                <img src="/Discord_Website_Demo.jpeg" alt="Atlas preview" className="w-full h-auto block" />
              </div>
              <div style={{ flexGrow: 1 }} />
              {/* CTA — blue filled */}
              <a
                href="https://discord.gg/42gCHUfJBG"
                target="_blank" rel="noopener noreferrer"
                className="btn-glow btn-glow-teal w-full py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center bg-brand-accent shadow-xl shadow-brand-accent/20"
              >
                Try Atlas on Discord
              </a>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};
