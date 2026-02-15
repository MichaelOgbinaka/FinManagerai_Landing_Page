import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-3">
             <img 
               src="/Unworded_Logo-removebg-preview.png" 
               alt="FinManager AI Logo" 
               className="w-20 h-20 object-contain" 
             />
            <span className="font-bold text-3xl tracking-tight text-brand-black">
                FinManager AI
            </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#products" className="btn-glow btn-glow-teal px-6 py-2.5 rounded-xl bg-brand-accent text-white text-base font-bold shadow-md">
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-black focus:outline-none"
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl p-8 flex flex-col space-y-6 border-t border-gray-100">
          <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="btn-glow btn-glow-teal w-full text-center px-6 py-4 rounded-xl bg-brand-accent text-white font-bold text-lg">
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
};