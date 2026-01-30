'use client';

import { ShieldCheck, TrendingUp, Award, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: ShieldCheck,
    title: 'Earthquake Resistance',
    description: 'Soft ferrite-pearlite core allows our TMT bars to handle dynamic seismic loads with superior malleability.',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
  },
  {
    icon: TrendingUp,
    title: 'High Tensile Strength',
    description: 'Yield strength of 500 MPa and ultimate tensile strength of 575 MPa for heavy-duty construction.',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50',
  },
  {
    icon: Award,
    title: 'Extreme Fire Resistance',
    description: 'Capable of withstanding temperatures up to 600°C without compromising structural integrity.',
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
  },
  {
    icon: Truck,
    title: 'Corrosion Resistant',
    description: 'Advanced thermo-mechanical treatment creates a strong outer layer that resists corrosion effectively.',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 50,
    scale: 0.9,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 12,
    },
  },
};

export default function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden" id="about">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2" />
      
      <div className="container relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-bold rounded-full uppercase tracking-wider shadow-lg">
              Why Choose Us
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#003366] via-[#00509E] to-[#003366] bg-clip-text text-transparent leading-tight">
            The Origin of Strength
          </h2>
          
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            <span className="font-semibold text-[#003366]">Sheema Automatic Re-Rolling Mills Ltd. (SARM)</span> combines modern technology with 
            metallurgical expertise. Commissioned in <span className="font-semibold text-[#FF6600]">2002</span>, we deliver steel that defines 
            reliability for the nation&apos;s infrastructure.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                transition: { type: 'spring', stiffness: 300 }
              }}
              className="group relative"
            >
              {/* Modern Card Design */}
              <div className="relative h-full p-6 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-transparent overflow-hidden">
                
                {/* Gradient Border on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[2px] rounded-2xl`}>
                  <div className="absolute inset-[2px] bg-white rounded-2xl" />
                </div>
                
                {/* Content Container */}
                <div className="relative z-10">
                  {/* Icon Container */}
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`inline-flex w-16 h-16 rounded-xl items-center justify-center mb-5 bg-gradient-to-br ${feature.color} shadow-lg`}
                  >
                    <feature.icon 
                      className="w-8 h-8 text-white"
                      strokeWidth={2.5} 
                    />
                  </motion.div>
                  
                  {/* Title */}
                  <h3 className={`text-xl font-bold text-gray-900 mb-3 group-hover:bg-gradient-to-r ${feature.color} group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300`}>
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                  
                  {/* Bottom Accent Line */}
                  <motion.div 
                    className={`h-1 bg-gradient-to-r ${feature.color} rounded-full mt-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                </div>

                {/* Decorative Corner */}
                <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${feature.color} opacity-5 group-hover:opacity-10 transition-opacity`}
                  style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '22+', label: 'Years Experience', color: 'from-blue-600 to-cyan-600' },
            { value: '500+', label: 'Projects Completed', color: 'from-emerald-600 to-teal-600' },
            { value: '10K', label: 'MT Monthly Capacity', color: 'from-orange-600 to-red-600' },
            { value: 'ISO', label: 'Certified Quality', color: 'from-purple-600 to-pink-600' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                delay: 0.5 + index * 0.1, 
                type: 'spring' as const, 
                stiffness: 200,
                damping: 15
              }}
              whileHover={{ 
                y: -6, 
                transition: { type: 'spring' as const, stiffness: 400 }
              }}
              className="group relative text-center p-6 rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-transparent overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[2px] rounded-xl`}>
                <div className="absolute inset-[2px] bg-white rounded-xl" />
              </div>
              
              {/* Value */}
              <motion.div 
                className={`relative z-10 text-4xl md:text-5xl font-black mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
              >
                {stat.value}
              </motion.div>
              
              {/* Label */}
              <div className="relative z-10 text-gray-600 font-semibold text-xs md:text-sm uppercase tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
