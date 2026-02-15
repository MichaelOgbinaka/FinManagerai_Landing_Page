import React from 'react';
import { Background } from './components/Background';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { Products } from './components/Products';
import { Platforms } from './components/Platforms';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased text-brand-black min-h-screen relative selection:bg-brand-accent selection:text-white">
      {/* Background Canvas */}
      <Background />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col">
        <Navbar />
        
        <main>
          <Hero />
          <PainPoints />
          <Products />
          <Platforms />
          <Testimonials />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default App;
