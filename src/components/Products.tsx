'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Sheema 500W TMT Bar',
    category: 'TMT Bars',
    description: 'High strength thermo-mechanically treated bars (TMT 500W, 60G, 40G) for superior reinforcement.',
    image: '/images/steel-bars.png',
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    id: 2,
    name: 'SARM MS Angles',
    category: 'Structural Steel',
    description: 'Precision manufactured mild steel angles for versatile construction applications and frameworks.',
    image: '/images/steel-bars.png',
    gradient: 'from-emerald-600 to-teal-600',
  },
  {
    id: 3,
    name: 'SARM MS Channels',
    category: 'Structural Steel',
    description: 'Heavy-duty channels providing excellent structural support for bridges and industrial builds.',
    image: '/images/steel-bars.png',
    gradient: 'from-orange-600 to-red-600',
  },
  {
    id: 4,
    name: 'SARM MS Billets',
    category: 'Raw Materials',
    description: 'Premium quality mild steel billets used as the core raw material for rolling mills.',
    image: '/images/steel-bars.png',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    id: 5,
    name: 'SARM MS Square Bar',
    category: 'Merchant Bars',
    description: 'Solid square bars ideal for gates, grills, and general engineering purposes.',
    image: '/images/steel-bars.png',
    gradient: 'from-indigo-600 to-blue-600',
  },
  {
    id: 6,
    name: 'MS Flat Bar',
    category: 'Merchant Bars',
    description: 'Durable flat bars suitable for fabrication, industrial grating, and structural support.',
    image: '/images/steel-bars.png',
    gradient: 'from-rose-600 to-orange-600',
  },
];

export default function Products() {
  return (
    <section className="py-24 bg-white relative overflow-hidden" id="products">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 translate-y-1/2" />
      
      <div className="container relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 md:mb-16 gap-6 md:gap-8"
        >
          <div className="max-w-3xl text-center md:text-left w-full">
            {/* Our Products Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="inline-block mb-4 md:mb-6"
            >
              <motion.span 
                whileHover={{ scale: 1.08, y: -2 }}
                className="inline-flex items-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-3.5 bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 text-white text-sm md:text-base font-bold rounded-full uppercase tracking-wide shadow-xl hover:shadow-2xl hover:shadow-orange-500/40 transition-all duration-300 cursor-pointer border-2 border-white/20"
              >
                <svg 
                  className="w-4 h-4 md:w-5 md:h-5" 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Our Products
              </motion.span>
            </motion.div>

            {/* Main Title */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 md:mb-5 leading-tight"
            >
              <span className="block bg-gradient-to-r from-[#003366] via-[#00509E] to-[#0066CC] bg-clip-text text-transparent">
                Engineered
              </span>
              <span className="block bg-gradient-to-r from-[#FF6600] via-[#FF8C00] to-[#FFA500] bg-clip-text text-transparent">
                for Excellence
              </span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-gray-600 text-base md:text-lg lg:text-xl font-medium leading-relaxed px-4 md:px-0"
            >
              Discover our premium range of steel products, crafted with precision and certified for superior performance
            </motion.p>
          </div>
          
          {/* View All Products Button */}
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:flex items-center gap-3 px-6 lg:px-8 py-3 lg:py-4 bg-gradient-to-r from-[#003366] via-[#00509E] to-[#0066CC] text-white font-bold rounded-full shadow-2xl hover:shadow-orange-500/30 transition-all duration-300 relative group overflow-hidden whitespace-nowrap"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-3 text-sm lg:text-base">
              View All Products 
              <ArrowRight size={20} strokeWidth={2.5} />
            </span>
          </motion.button>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 sm:px-0">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.15, 
                duration: 0.6,
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-56 sm:h-64 md:h-72 overflow-hidden bg-gray-100">
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-15 group-hover:opacity-25 transition-opacity z-10`} />
                
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Category Badge */}
                <div className="absolute top-4 right-4 z-20">
                  <span className={`bg-gradient-to-r ${product.gradient} text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wide shadow-lg backdrop-blur-sm`}>
                    {product.category}
                  </span>
                </div>

                {/* View Details Overlay */}
                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-6 py-3 bg-white text-gray-900 font-bold rounded-full shadow-2xl flex items-center gap-2 hover:bg-gradient-to-r ${product.gradient} hover:text-white transition-all`}
                  >
                    View Details
                    <ArrowRight size={18} />
                  </motion.button>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-5 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3 group-hover:text-[#003366] transition-colors">
                  {product.name}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-4 md:mb-5">
                  {product.description}
                </p>
                
                {/* Features */}
                <div className="flex items-center gap-2 mb-4 md:mb-5 p-2.5 bg-green-50 rounded-lg border border-green-100">
                  <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-green-600 flex-shrink-0" fill="currentColor" />
                  <span className="text-xs font-bold text-green-700">ISO & BDS Certified</span>
                </div>

                {/* Bottom Section */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Quality Standard</p>
                    <p className={`text-sm font-bold bg-gradient-to-r ${product.gradient} bg-clip-text text-transparent`}>
                      Premium Grade
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: -45 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-10 h-10 md:w-11 md:h-11 rounded-full bg-gradient-to-r ${product.gradient} flex items-center justify-center text-white shadow-md hover:shadow-lg transition-all flex-shrink-0`}
                  >
                    <ArrowRight size={18} strokeWidth={2.5} className="md:w-5 md:h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Mobile View All Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 md:mt-12 text-center md:hidden px-4"
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative inline-flex items-center gap-2 md:gap-3 px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-[#003366] via-[#00509E] to-[#0066CC] text-white font-bold rounded-full shadow-2xl hover:shadow-orange-500/30 transition-all duration-300 overflow-hidden group w-full sm:w-auto"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base">
              View All Products 
              <ArrowRight size={18} strokeWidth={2.5} className="md:w-5 md:h-5" />
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
