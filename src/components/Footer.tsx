'use client';

import React from 'react';
import { FOOTER_LINKS } from '../constants';
import { Linkedin, Twitter, Instagram, Facebook, Youtube, ArrowUp } from 'lucide-react';

const socialIcons = {
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube
};

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0a0a0a] pt-12 sm:pt-16 md:pt-20 pb-6 sm:pb-8 md:pb-10 border-t border-white/10 px-4 sm:px-6 md:px-8 lg:px-20">
      {/* Blueprint Grid Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundSize: '40px 40px',
          backgroundImage: `
            linear-gradient(to right, rgba(242, 127, 13, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(242, 127, 13, 0.05) 1px, transparent 1px)
          `
        }}
      />
      
      {/* Decorative Blueprint Lines */}
      <div className="absolute top-0 left-1/4 h-full w-[1px] bg-white/5 hidden lg:block"></div>
      <div className="absolute top-0 left-1/2 h-full w-[1px] bg-white/5 hidden lg:block"></div>
      <div className="absolute top-0 left-3/4 h-full w-[1px] bg-white/5 hidden lg:block"></div>
      <div className="absolute top-16 sm:top-20 md:top-24 left-0 w-full h-[1px] bg-[#f27f0d]/10"></div>
      
      <div className="relative z-10">
        {/* Main Logo Text in Background */}
        <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-12 md:mb-16 opacity-40 select-none">
           <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 border-2 sm:border-3 md:border-4 border-white/20 flex items-center justify-center flex-shrink-0">
             <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white/40 italic">S</span>
           </div>
           <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black text-white/20 tracking-tighter">Sheema Steel</h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-12 sm:mb-16 md:mb-20">
          <div>
            <h3 className="text-[#f27f0d] font-bold uppercase tracking-widest mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm">Company</h3>
            <ul className="space-y-3 sm:space-y-4">
              {FOOTER_LINKS.company.map(link => (
                <li key={link}><a href="#" className="text-white/60 hover:text-white transition-colors text-xs sm:text-sm">{link}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-[#f27f0d] font-bold uppercase tracking-widest mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm">Services</h3>
            <ul className="space-y-3 sm:space-y-4">
              {FOOTER_LINKS.services.map(link => (
                <li key={link}><a href="#" className="text-white/60 hover:text-white transition-colors text-xs sm:text-sm">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#f27f0d] font-bold uppercase tracking-widest mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm">Resources</h3>
            <ul className="space-y-3 sm:space-y-4">
              {FOOTER_LINKS.resources.map(link => (
                <li key={link}><a href="#" className="text-white/60 hover:text-white transition-colors text-xs sm:text-sm">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#f27f0d] font-bold uppercase tracking-widest mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm">Contact</h3>
            <div className="text-white/60 space-y-4 sm:space-y-5 md:space-y-6 text-xs sm:text-sm">
              <div>
                <p className="font-bold text-white/80 mb-1.5 sm:mb-2">Office Address:</p>
                <p>450 Industrial Drive,<br />City of Industry, CA</p>
              </div>
              <div>
                <p className="font-bold text-white/80 mb-1.5 sm:mb-2">Phone:</p>
                <p>+1 (555) 123-4567</p>
              </div>
              <div>
                <p className="font-bold text-white/80 mb-1.5 sm:mb-2">Email:</p>
                <p className="hover:text-[#f27f0d] transition-colors cursor-pointer">contact@sheemasteel.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 sm:gap-10 pb-10 sm:pb-12 md:pb-16 border-b border-white/10">
          <div className="w-full md:w-1/2">
            <p className="text-white/60 mb-3 sm:mb-4 text-xs sm:text-sm font-medium">Newsletter Signup</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-white/5 border border-white/10 px-3 sm:px-4 py-2.5 sm:py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#f27f0d] transition-colors rounded-sm"
              />
              <button className="bg-[#0a0a0a] border-2 border-[#f27f0d]/50 text-[#f27f0d] font-black px-8 sm:px-10 py-2.5 sm:py-3 hover:bg-[#f27f0d] hover:text-black transition-all rounded-sm relative group overflow-hidden text-sm">
                <span className="relative z-10 uppercase tracking-tighter">Subscribe</span>
                <div className="absolute top-0 right-0 w-3 sm:w-4 h-3 sm:h-4 bg-[#f27f0d] translate-x-2 -translate-y-2 rotate-45 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform"></div>
              </button>
            </div>
          </div>

          <div className="flex gap-3 sm:gap-4">
            {Object.entries(socialIcons).map(([name, Icon]) => (
              <a 
                key={name} 
                href="#" 
                className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:border-[#f27f0d] hover:text-[#f27f0d] hover:bg-[#f27f0d]/10 transition-all"
              >
                <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright & Back to top */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 sm:mt-8 md:mt-10 text-white/40 text-[10px] sm:text-xs font-medium uppercase tracking-widest">
          <p className="text-center sm:text-left">© 2026 Sheema Steel. All rights reserved.</p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-white/60 hover:text-[#f27f0d] transition-colors py-2.5 sm:py-3 px-5 sm:px-6 border border-white/20 bg-white/5 hover:border-[#f27f0d] rounded-sm text-[10px] sm:text-xs"
          >
            Back to Top <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
