'use client';

import { motion } from 'framer-motion';
import { Building2, Hammer, Shield, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Building2,
    text: 'Multistoried Buildings',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Hammer,
    text: 'Industrial Construction',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Shield,
    text: 'Superior Strength',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: TrendingUp,
    text: 'Advanced Metallurgy',
    color: 'from-purple-500 to-pink-500',
  },
];

export default function Welcome() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full filter blur-3xl opacity-30" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-50 rounded-full filter blur-3xl opacity-30" />
      
      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="inline-block mb-5"
          >
            <span className="px-6 py-2.5 bg-[#003366] text-white text-sm font-bold rounded-full uppercase tracking-wide shadow-md">
              Welcome to
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-extrabold mb-4"
          >
            <span className="text-[#003366]">
              SHEEMA STEEL
            </span>
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-[#FF6600] to-[#FF8C00] mx-auto rounded-full"
          />
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative pl-6 border-l-4 border-[#003366]"
            >
              <p className="text-gray-700 leading-relaxed text-lg">
                Since the dawn of civilization, metals and materials have played a key role in the life of man. 
                Without effective utilization of metals and materials the spectacular engineering achievements of 
                the present age would not have been possible.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl border-l-4 border-[#FF6600]"
            >
              <p className="text-gray-700 leading-relaxed text-base">
                Whether it is a structure of multistoried building, a huge dam or whether they are components of 
                machines they all lean heavily on metals in some form or the other. Not only stress condition but 
                also the temperature effects have become important.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
            >
              <p className="text-gray-700 leading-relaxed text-base mb-4">
                Until a decade or two ago, engineering designs were based on available materials. The position is 
                now reversing and a time has now come when the designer can dictate the properties that he needs 
                in the structure.
              </p>
              <p className="text-gray-600 leading-relaxed text-sm">
                This means that when a metal is put into use whatever it is a piece of a 
                reinforcement bars or other things, it must have in it an optimum combination of mechanical 
                properties, tensile strength or yield strength and ductility.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Highlighted Box */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:sticky lg:top-24"
          >
            <div className="bg-gradient-to-br from-[#003366] to-[#00509E] rounded-2xl shadow-2xl p-8 text-white">
              <div className="mb-8">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 border-2 border-white/30">
                  <Shield className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-3xl font-bold mb-4">
                  Metallurgical Excellence
                </h3>
                <div className="w-16 h-1 bg-[#FF6600] rounded-full mb-6" />
                <p className="text-white/90 leading-relaxed text-base">
                  All of those properties can be developed and controlled by making a judicious use of methods and{' '}
                  <span className="font-bold text-white">Sheema Automatic Re-Rolling Mills Ltd. (SARM)</span>{' '}
                  is a sincere follower of those metallurgical methods of steel making.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all border border-white/20"
                  >
                    <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center mb-3 shadow-lg">
                      <feature.icon className={`w-6 h-6 bg-gradient-to-br ${feature.color} bg-clip-text text-transparent`} strokeWidth={2.5} fill="currentColor" />
                    </div>
                    <p className="text-xs font-bold text-white text-center leading-tight">
                      {feature.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Bottom CTA */}
              <div className="pt-6 border-t border-white/20">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                  <p className="text-sm text-white/90 leading-relaxed">
                    Information given here will help you to know about us and our product, so that you may take 
                    the right decision for purchasing{' '}
                    <span className="font-bold text-[#FF6600]">MS DEFORMED BARS</span> which is an essential 
                    part of your construction.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats/Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="grid md:grid-cols-3 gap-6"
        >
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 text-center"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-6 h-6 text-[#003366]" strokeWidth={2.5} />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Modern Technology</h4>
            <p className="text-sm text-gray-600">
              Advanced equipment and processes for superior quality
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-[#FF6600] to-[#FF8C00] rounded-xl p-6 shadow-lg text-center text-white"
          >
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-white/30">
              <Hammer className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <h4 className="text-lg font-bold mb-2">Premium Quality</h4>
            <p className="text-sm text-white/90">
              MS Deformed Bars meeting international standards
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 text-center"
          >
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-green-600" strokeWidth={2.5} />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-2">Trusted Partner</h4>
            <p className="text-sm text-gray-600">
              Reliable steel solutions for your construction
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
