'use client';

import { motion } from 'framer-motion';
import { Factory, Layers, Leaf, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

export default function FuturisticHero() {
  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden bg-[#0a0a0a]">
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

      {/* Top Navigation */}
      <header className="relative z-50 flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-20 py-4 sm:py-5 md:py-6 bg-transparent border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-6 md:gap-10">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-[#f27f0d] p-1 rounded-sm">
              <Layers className="text-[#0a0a0a] w-5 h-5 sm:w-6 sm:h-6" strokeWidth={3} />
            </div>
            <h2 className="text-white text-base sm:text-lg md:text-xl font-bold tracking-tighter uppercase">Sheema Steel</h2>
          </div>
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            <a className="text-white/70 hover:text-[#f27f0d] text-sm font-medium transition-colors" href="#">System_Home</a>
            <a className="text-white/70 hover:text-[#f27f0d] text-sm font-medium transition-colors" href="#">Engineering</a>
            <a className="text-white/70 hover:text-[#f27f0d] text-sm font-medium transition-colors" href="#">Fabrication</a>
            <a className="text-white/70 hover:text-[#f27f0d] text-sm font-medium transition-colors" href="#">Contact</a>
          </nav>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          
          <motion.button 
            whileHover={{ boxShadow: '0 0 20px rgba(242,127,13,0.4)' }}
            className="flex items-center gap-1.5 sm:gap-2 bg-[#f27f0d] px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 rounded-lg text-[#0a0a0a] text-xs sm:text-sm font-bold transition-all"
          >
            <span className="hidden sm:inline">Request Technical Quote</span>
            <span className="sm:hidden">Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </motion.button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative flex-grow flex flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-20 py-12 sm:py-16 md:py-20">
        {/* Large Background Outline Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
          <h1 
            className="text-[8rem] sm:text-[10rem] md:text-[14rem] lg:text-[20rem] xl:text-[24rem] font-black leading-none opacity-20 uppercase tracking-tighter translate-y-20"
            style={{
              WebkitTextStroke: '1px rgba(242, 127, 13, 0.3)',
              color: 'transparent'
            }}
          >
            SHEEMA
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center relative z-10">
          {/* Hero Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6 sm:gap-8 max-w-2xl"
          >
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-3 text-[#f27f0d] font-mono text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase">
                <span className="h-px w-6 sm:w-8 bg-[#f27f0d]" />
                Industrial Intelligence
              </div>
              <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[0.95] tracking-tight">
                Forging the Future of <span className="text-[#f27f0d] italic">Infrastructure.</span>
              </h1>
              <p className="text-white/60 text-sm sm:text-base md:text-lg lg:text-xl font-light leading-relaxed max-w-lg mt-3 sm:mt-4">
                Redefining steel manufacturing with precision CAD-driven engineering and sustainable high-capacity fabrication for the modern industrial age.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-2 sm:mt-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#f27f0d]/10 border border-[#f27f0d]/30 px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-[#f27f0d] font-bold hover:bg-[#f27f0d]/20 transition-all flex items-center justify-center gap-3 group text-sm sm:text-base"
              >
                Explore Projects
                <motion.span 
                  className="group-hover:translate-x-1 transition-transform"
                >
                  →
                </motion.span>
              </motion.button>
              
              <div className="flex items-center gap-3 sm:gap-4 px-4 justify-center sm:justify-start">
                <div className="flex flex-col">
                  <span className="text-white text-lg sm:text-xl font-bold">250k+</span>
                  <span className="text-white/40 text-[9px] sm:text-[10px] uppercase tracking-widest">Tons Fabricated</span>
                </div>
                <div className="w-px h-8 sm:h-10 bg-white/10" />
                <div className="flex flex-col">
                  <span className="text-white text-lg sm:text-xl font-bold">100%</span>
                  <span className="text-white/40 text-[9px] sm:text-[10px] uppercase tracking-widest">Precision Rating</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Visual Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[350px] sm:h-[400px] md:h-[450px] lg:h-[500px] mt-8 lg:mt-0"
          >
            {/* Main Industrial Visual */}
            <div className="absolute inset-0 rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0a0a] via-transparent to-[#f27f0d]/10 mix-blend-overlay" />
              <Image
                src="/images/steel-bars.png"
                alt="Modern industrial steel factory"
                fill
                className="object-cover"
              />
            </div>

            {/* Overlapping Glass Card - Left */}
            
          </motion.div>
        </div>
      </main>

      {/* Feature Grid Section */}
      <section className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-20 pb-12 sm:pb-16 md:pb-20 mt-8 sm:mt-10 lg:mt-0">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {/* Feature 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="group relative overflow-hidden p-6 sm:p-7 md:p-8 rounded-xl sm:rounded-2xl transition-all backdrop-blur-md bg-white/5 border border-white/5 hover:border-[#f27f0d]/30"
          >
            <div className="relative z-10">
              <div className="text-[#f27f0d] mb-4 sm:mb-5 md:mb-6">
                <Factory size={32} className="sm:w-9 sm:h-9" />
              </div>
              <h2 className="text-white text-lg sm:text-xl font-bold mb-2 sm:mb-3">Industrial Scale</h2>
              <p className="text-white/50 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 md:mb-6">Heavy-duty solutions for massive infrastructure. We handle projects of any magnitude with optimized workflows.</p>
              <a className="inline-flex items-center gap-2 text-[#f27f0d] text-[10px] sm:text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all" href="#">
                Review Capabilities <ArrowUpRight size={12} className="sm:w-3.5 sm:h-3.5" />
              </a>
            </div>
            <div className="absolute -right-4 -bottom-4 text-white/5 transition-transform group-hover:scale-110">
              <Factory size={80} className="sm:w-24 sm:h-24 md:w-28 md:h-28" />
            </div>
          </motion.div>

          {/* Feature 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="group relative overflow-hidden p-6 sm:p-7 md:p-8 rounded-xl sm:rounded-2xl transition-all backdrop-blur-md bg-white/5 border border-white/5 hover:border-[#f27f0d]/30"
          >
            <div className="relative z-10">
              <div className="text-[#f27f0d] mb-4 sm:mb-5 md:mb-6">
                <Layers size={32} className="sm:w-9 sm:h-9" />
              </div>
              <h2 className="text-white text-lg sm:text-xl font-bold mb-2 sm:mb-3">CAD Engineering</h2>
              <p className="text-white/50 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 md:mb-6">Advanced 3D modeling and structural analysis ensure every beam meets exacting tolerances before fabrication.</p>
              <a className="inline-flex items-center gap-2 text-[#f27f0d] text-[10px] sm:text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all" href="#">
                Design Workflow <ArrowUpRight size={12} className="sm:w-3.5 sm:h-3.5" />
              </a>
            </div>
            <div className="absolute -right-4 -bottom-4 text-white/5 transition-transform group-hover:scale-110">
              <Layers size={80} className="sm:w-24 sm:h-24 md:w-28 md:h-28" />
            </div>
          </motion.div>

          {/* Feature 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="group relative overflow-hidden p-6 sm:p-7 md:p-8 rounded-xl sm:rounded-2xl transition-all backdrop-blur-md bg-white/5 border border-white/5 hover:border-[#f27f0d]/30 sm:col-span-2 lg:col-span-1"
          >
            <div className="relative z-10">
              <div className="text-[#f27f0d] mb-4 sm:mb-5 md:mb-6">
                <Leaf size={32} className="sm:w-9 sm:h-9" />
              </div>
              <h2 className="text-white text-lg sm:text-xl font-bold mb-2 sm:mb-3">Sustainable Flux</h2>
              <p className="text-white/50 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 md:mb-6">Eco-friendly manufacturing processes and high-efficiency recycling loops to reduce the industrial footprint.</p>
              <a className="inline-flex items-center gap-2 text-[#f27f0d] text-[10px] sm:text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all" href="#">
                Impact Report <ArrowUpRight size={12} className="sm:w-3.5 sm:h-3.5" />
              </a>
            </div>
            <div className="absolute -right-4 -bottom-4 text-white/5 transition-transform group-hover:scale-110">
              <Leaf size={80} className="sm:w-24 sm:h-24 md:w-28 md:h-28" />
            </div>
          </motion.div>
        </div>
      </section>

      
    </div>
  );
}
