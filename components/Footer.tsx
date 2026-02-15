import React from 'react';
import { Mail, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-20 pb-12 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
                <div className="flex items-center space-x-3 mb-8">
                     <img 
                       src="/Unworded_Logo-removebg-preview.png" 
                       alt="FinManager AI Logo" 
                       className="w-20 h-20 object-contain"
                     />
                    <span className="text-brand-black font-bold text-3xl tracking-tight">FinManager AI</span>
                </div>
                <div className="flex space-x-6">
                    <a href="https://x.com/MindVestAI" target="_blank" rel="noopener noreferrer" className="text-brand-grey hover:text-brand-accent transition-colors"><Twitter size={24} /></a>
                    <a href="https://www.linkedin.com/company/finmanagerai/" target="_blank" rel="noopener noreferrer" className="text-brand-grey hover:text-brand-accent transition-colors"><Linkedin size={24} /></a>
                </div>
            </div>

            <div className="flex flex-col md:items-end justify-center">
                <h3 className="text-brand-black font-bold text-2xl mb-4">Questions?</h3>
                <a href="mailto:accesspoint@finmanagerai.com" className="flex items-center gap-2 text-brand-accent hover:underline mb-2 font-bold text-lg">
                    <Mail size={20} /> accesspoint@finmanagerai.com
                </a>
            </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-brand-grey">
            <p>&copy; 2026 FinManager AI. All rights reserved.</p>
            <div className="flex space-x-8 mt-4 md:mt-0">
                <a href="https://www.mind-vest.io/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-brand-black">Privacy Policy</a>
                <a href="https://www.mind-vest.io/terms" target="_blank" rel="noopener noreferrer" className="hover:text-brand-black">Terms of Service</a>
            </div>
        </div>
      </div>
    </footer>
  );
};
