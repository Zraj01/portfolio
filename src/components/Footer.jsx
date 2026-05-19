import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-luxury-black pt-20 pb-10 border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div className="mb-8 md:mb-0">
            <a href="#" className="text-3xl font-display font-bold tracking-tighter text-white">
              RC<span className="text-[#c5a059]">.</span>
            </a>
            <p className="text-gray-500 text-sm mt-4 max-w-xs">
              Building scalable web experiences with clean code & premium user interfaces.
            </p>
          </div>
          
          <div className="flex gap-8">
            <a href="#about" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">About</a>
            <a href="#projects" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Work</a>
            <a href="#contact" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
          <p className="text-gray-600 text-xs mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Raj Choudhary. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-600 hover:text-[#c5a059] text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-[#c5a059] text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Large background text */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden flex justify-center pointer-events-none opacity-[0.02] select-none z-0">
        <h1 className="text-[15vw] font-display font-bold whitespace-nowrap leading-none">
          PORTFOLIO
        </h1>
      </div>
    </footer>
  );
};

export default Footer;
