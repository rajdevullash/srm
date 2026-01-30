'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: '/images/hero-bg.png',
    title: 'The Origin of Strength',
    subtitle: 'Delivering premium quality steel solutions with over two decades of excellence.',
    highlight: 'Strength',
  },
  {
    id: 2,
    image: '/images/hero-factory.png',
    title: 'Advanced Technology',
    subtitle: 'State-of-the-art manufacturing facilities ensuring precision and durability.',
    highlight: 'Technology',
  },
  {
    id: 3,
    image: '/images/hero-bridge.png',
    title: 'Building the Nation',
    subtitle: 'From skyscrapers to bridges, we provide the backbone of modern infrastructure.',
    highlight: 'Nation',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900 group">
      {/* Background Slideshow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#001F33]/90 via-[#003366]/60 to-[#001F33]/30" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="container relative z-10 text-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-[var(--secondary)] font-bold tracking-wider mb-4 text-lg md:text-xl uppercase shadow-sm">
              Sheema Automatic Re-Rolling Mills Ltd.
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              The Origin of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">
                {slides[currentSlide].highlight}
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-gray-200 text-lg md:text-xl mb-10 drop-shadow-md font-medium">
              {slides[currentSlide].subtitle}
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-[var(--secondary)] text-white font-bold rounded-full shadow-lg hover:shadow-orange-500/20 transition-shadow"
              >
                Explore Products
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-[#002B4D] transition-colors"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft size={32} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all opacity-0 group-hover:opacity-100"
      >
        <ChevronRight size={32} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index ? 'bg-[var(--secondary)] w-8' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
