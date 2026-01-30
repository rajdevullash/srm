'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'BRIDGE EXPANSION - NY',
    coord: 'COORD: 40.7128° N, 74.0060° W',
    tonnage: '50,000 MT',
    location: 'NY, USA',
    status: 'ACTIVE',
    statusColor: '#4ade80',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1200&auto=format&fit=crop',
    category: 'INFRASTRUCTURE'
  },
  {
    id: 2,
    title: 'DUBAI TOWER I',
    coord: 'LIVE_STATUS: ACTIVE',
    height: '823m',
    status: 'ACTIVE',
    statusColor: '#4ade80',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop',
    category: 'COMMERCIAL'
  },
  {
    id: 3,
    title: 'DUBAI TOWER II',
    coord: 'COORD: 25.2048° N, 55.2708° E',
    status: 'IN PROGRESS',
    statusColor: '#fbbf24',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&auto=format&fit=crop',
    category: 'COMMERCIAL'
  },
  {
    id: 4,
    title: 'ELIBON W',
    coord: '',
    status: 'PLANNING',
    statusColor: '#f27f0d',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&auto=format&fit=crop',
    category: 'FABRICATION'
  },
  {
    id: 5,
    title: 'REFINERY MODULES - TX',
    coord: 'GEO: 29.76° N, 95.37° W',
    tonnage: '15,000 MT',
    location: 'TX, USA',
    status: 'COMPLETED',
    statusColor: '#60a5fa',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&auto=format&fit=crop',
    category: 'FABRICATION'
  }
];

const categories = ['ALL PRODUCTS', 'COMMERCIAL', 'INFRASTRUCTURE', 'FABRICATION'];

export default function RelatedProjects() {
  const [activeCategory, setActiveCategory] = useState('ALL PRODUCTS');

  // Filter projects based on active category
  const filteredProjects = activeCategory === 'ALL PRODUCTS' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="relative w-full bg-[#0a0a0a] py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-20">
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

      <div className="relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 sm:mb-8"
        >
          <p className="text-[#f27f0d]/60 text-[10px] sm:text-xs font-mono uppercase tracking-widest mb-3 sm:mb-4">
            Portfolio
          </p>
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 sm:mb-8">
            RELATED WORK / PROJECTS
          </h2>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all rounded-sm ${
                  activeCategory === category
                    ? 'bg-[#f27f0d] text-black'
                    : 'bg-transparent border border-white/20 text-white hover:border-[#f27f0d] hover:text-[#f27f0d]'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mt-8 sm:mt-10 md:mt-12">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => {
              const isLarge = index === 0 && filteredProjects.length >= 3;
              
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`group relative rounded-lg overflow-hidden border border-white/10 cursor-pointer bg-[#1a1a1a] ${
                    isLarge ? 'h-[300px] sm:h-[350px] md:h-[400px] sm:col-span-2 lg:col-span-2' : 'h-[250px] sm:h-[280px] md:h-[300px]'
                  }`}
                >
                  <div className="relative w-full h-full bg-gradient-to-br from-slate-800 to-slate-900">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      priority={index === 0}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  
                  <div className="absolute top-4 sm:top-5 md:top-6 left-4 sm:left-5 md:left-6 flex items-center gap-2 sm:gap-3">
                    {project.coord && (
                      <span className="text-[8px] sm:text-[9px] font-mono text-white/60 uppercase tracking-widest">
                        {project.coord}
                      </span>
                    )}
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <div 
                        className="w-1.5 h-1.5 rounded-full animate-pulse" 
                        style={{ backgroundColor: project.statusColor }}
                      />
                      <span className="text-[8px] sm:text-[9px] font-mono text-white/60 uppercase tracking-widest">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="absolute bottom-4 sm:bottom-5 md:bottom-6 left-4 sm:left-5 md:left-6 right-4 sm:right-5 md:right-6">
                    <h3 className={`text-white font-bold mb-2 sm:mb-3 tracking-tight ${
                      isLarge ? 'text-xl sm:text-2xl lg:text-3xl mb-3 sm:mb-4' : 'text-base sm:text-lg'
                    }`}>
                      {project.title}
                    </h3>
                    <div className="flex items-center justify-between flex-wrap gap-3">
                      {(project.tonnage || project.height) && (
                        <div className="flex gap-3 sm:gap-4 md:gap-6 text-[10px] sm:text-xs font-mono text-white/80">
                          {project.tonnage && (
                            <div>
                              <span className="text-white/50 block mb-0.5 sm:mb-1">TONNAGE</span>
                              <span className="text-white font-bold">{project.tonnage}</span>
                            </div>
                          )}
                          {project.location && (
                            <div>
                              <span className="text-white/50 block mb-0.5 sm:mb-1">LOCATION</span>
                              <span className="text-white font-bold">{project.location}</span>
                            </div>
                          )}
                          {project.height && (
                            <div>
                              <span className="text-white/50 block mb-0.5 sm:mb-1">HEIGHT</span>
                              <span className="text-white font-bold">{project.height}</span>
                            </div>
                          )}
                        </div>
                      )}
                      <motion.button
                        whileHover={{ scale: 1.1, rotate: 45 }}
                        className={`rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-[#f27f0d] hover:border-[#f27f0d] transition-colors flex-shrink-0 ${
                          isLarge ? 'w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12' : 'w-9 h-9 sm:w-10 sm:h-10'
                        }`}
                      >
                        <ArrowUpRight className={isLarge ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-3.5 h-3.5 sm:w-4 sm:h-4'} />
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              );
            })
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-white/40 text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
