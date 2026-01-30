'use client';

import { motion } from 'framer-motion';
import { Newspaper, CheckCircle, Zap, Factory } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    icon: Factory,
    title: 'Whether it is a structure of multi storied building',
    description: 'Our high-quality steel bars are perfect for constructing tall, durable multi-storied buildings with superior strength.',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
  },
  {
    id: 2,
    icon: CheckCircle,
    title: 'SARM MS DEFORMED BARS got BSTI approval BDS',
    description: 'We are proud to announce that our MS Deformed Bars have received official BSTI approval under BDS standards.',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50',
    featured: true,
  },
  {
    id: 3,
    icon: Zap,
    title: 'TO ACHIEVE IT, WE COMMIT OURSELVES TO',
    description: 'Our commitment to excellence drives us to maintain the highest quality standards in every aspect of steel production.',
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
  },
  {
    id: 4,
    icon: Factory,
    title: 'SHEEMA AUTOMATIC RE-ROLLING MILLS LTD',
    description: 'Leading the steel industry with state-of-the-art automatic re-rolling technology and innovative manufacturing processes.',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
  },
];

export default function News() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-20" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-orange-100 rounded-full filter blur-3xl opacity-20" />
      
      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16 px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="inline-block mb-4 md:mb-5"
          >
            <span className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-3.5 bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 text-white text-sm md:text-base font-bold rounded-full uppercase tracking-wide shadow-xl hover:shadow-2xl hover:shadow-orange-500/40 transition-all duration-300 cursor-pointer border-2 border-white/20">
              <Newspaper className="w-4 h-4 md:w-5 md:h-5" strokeWidth={2.5} />
              Latest News
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3 md:mb-4"
          >
            <span className="text-[#003366]">
              What&apos;s New at SARM
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto px-4"
          >
            Stay updated with our latest achievements, certifications, and innovations in steel manufacturing
          </motion.p>
        </motion.div>

        {/* News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10 md:mb-12 px-4 sm:px-0">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${
                item.featured ? 'sm:col-span-2' : ''
              }`}
            >
              {/* Gradient Border */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[2px] rounded-2xl`}>
                <div className="absolute inset-[2px] bg-white rounded-2xl" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-5 md:p-6 h-full flex flex-col">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 md:mb-4 shadow-lg flex-shrink-0`}
                >
                  <item.icon className="w-6 h-6 md:w-7 md:h-7 text-white" strokeWidth={2.5} />
                </motion.div>

                {/* Title */}
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2 md:mb-3 line-clamp-2 group-hover:text-[#003366] transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-3 md:mb-4 flex-grow line-clamp-3">
                  {item.description}
                </p>

                {/* Bottom Badge */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className={`text-xs font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent uppercase tracking-wide`}>
                    {item.featured ? 'Featured News' : 'Latest Update'}
                  </span>
                  <motion.div
                    className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.color}`}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Featured Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="relative bg-gradient-to-r from-[#003366] via-[#00509E] to-[#003366] rounded-2xl overflow-hidden shadow-2xl mx-4 sm:mx-0"
        >
          <div className="absolute inset-0 bg-[url('/images/steel-bars.png')] opacity-5 bg-cover bg-center" />
          
          <div className="relative z-10 p-6 sm:p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
              <div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', delay: 0.6 }}
                  className="inline-block mb-4"
                >
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border-2 border-white/30">
                    <CheckCircle className="w-7 h-7 md:w-8 md:h-8 text-white" strokeWidth={2.5} />
                  </div>
                </motion.div>
                
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">
                  BSTI Approved & BDS Certified
                </h3>
                <p className="text-white/90 text-base md:text-lg leading-relaxed mb-5 md:mb-6">
                  Our MS Deformed Bars meet the highest quality standards set by Bangladesh Standards and Testing Institution (BSTI) and comply with all BDS specifications.
                </p>
                
                <div className="flex flex-wrap gap-2 md:gap-3">
                  <div className="px-3 py-2 md:px-4 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                    <span className="text-white text-xs md:text-sm font-bold">ISO Certified</span>
                  </div>
                  <div className="px-3 py-2 md:px-4 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                    <span className="text-white text-xs md:text-sm font-bold">BDS Compliant</span>
                  </div>
                  <div className="px-3 py-2 md:px-4 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                    <span className="text-white text-xs md:text-sm font-bold">BSTI Approved</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {[
                  { label: 'Years of Excellence', value: '22+' },
                  { label: 'Monthly Capacity', value: '10K MT' },
                  { label: 'Quality Standards', value: '100%' },
                  { label: 'Customer Trust', value: '500+' },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + idx * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4 md:p-5 text-center border border-white/20"
                  >
                    <div className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-1 md:mb-2">
                      {stat.value}
                    </div>
                    <div className="text-white/80 text-[10px] sm:text-xs font-semibold uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
