'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const newsData = [
  {
    id: '084',
    title: 'Steel Output Surge: New Facility Online',
    date: '2023-11-20',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDm6gDHaYtkv_-DBxlBtnEF9Ip0r6w7bXg9RuL81W2jzRv4XHowgc89SrIYrJdRMxV2ZVdXJfoBk7M1AP95g9NwYU9k6z-t6vnZh1yX7D9YnyohaqAEOnDBs00iyZrJkIepgnlD07d-t7U0nslqBlto2XqDtS3_FdeX5J8h9KBslYJ76qMAlPftAsVIQmeV8lyOVds2XZ-YvruQ6L7uvkFy0tZD3YmhYJcLNAWg5qqBnrqTpPW0Q9vrgUXziyxvJisUqTGHT7G4YmU'
  },
  {
    id: '085',
    title: 'Large Crane Strane Assembly Report',
    date: '2023-11-20',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmGdH-Em7177ZlreVDylv_ID6uyDli6JR46Y-QrnxtJc9Z4cFBT23smPNNAaIg-qavyaxe2a7jijs1IPG9eToh40TnhiV6xBt_MpygdXZ8AdJDDl0OWSVIvWBcOnWmsyHz9qtSwrVniRSvEcMTAgFrAB_EXuvBzer27Qf9irlAnoZqu_sQhJkAbGjU_UwyZ8g86hnnBL9tUhtfa0RQccCpNV15sk7lRx0w7_lHxweTsFIFODsLdPpb9KGWoM6WvL56d_5jc5SEyi10'
  },
  {
    id: '086',
    title: 'Produce: Robotic Welding Arm Robotizing Looms',
    date: '2023-11-30',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnL5hap2YZLpZeO4fHRbQx0x3YlIO1vur59NRD4HB9Rhqz3d0ZLAmZG7nUXQ_Yo89fRXaSWDw_YbMKG4bHRZY7WRBwDDHlVMGLQv5ESGHQgwh-21KD7KEXOvhpiLZiS_Q5MwhdQv-Ul7C1v6jAy0ecPbOvB4xCe5DEtNiJ3vlPb0GuBEJWbaFrWO_tzOR3AF4zUB5enwM9dDFCIYda_TPCiVHqNYG7OJOhDpbGiNPwxRuLtPzcn8odvd20B3irC3Z1J4DqUoIVDJEv'
  }
];

export default function LatestNews() {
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
          className="mb-8 sm:mb-10 md:mb-12 lg:mb-16"
        >
          <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="h-px w-8 sm:w-10 md:w-12 bg-[#f27f0d]" />
            <span className="text-[#f27f0d] text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.15em] sm:tracking-[0.2em] font-medium">
              Company Updates
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 sm:gap-6">
            <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Latest News
            </h2>
            <motion.a
              href="#"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group flex sm:hidden md:flex items-center gap-2 sm:gap-3 px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 border border-white/20 hover:border-[#f27f0d] bg-white/5 hover:bg-[#f27f0d]/10 rounded-sm transition-all duration-300 w-fit"
            >
              <span className="text-white/80 group-hover:text-[#f27f0d] text-xs sm:text-sm uppercase tracking-wider font-medium transition-colors whitespace-nowrap">
                View All News
              </span>
              <motion.svg
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/60 group-hover:text-[#f27f0d] transition-colors flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                initial={{ x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.3 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </motion.a>
          </div>
        </motion.div>

        {/* News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {newsData.map((news, index) => (
            <motion.article
              key={news.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative h-[350px] sm:h-[400px] md:h-[450px] rounded-lg sm:rounded-xl overflow-hidden border border-white/10 hover:border-[#f27f0d]/50 transition-all duration-500 cursor-pointer"
            >
              {/* Background Image */}
              <div className="relative w-full h-full">
                <Image
                  src={news.image}
                  alt={news.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />
              </div>

              {/* Content Card */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5 md:p-6">
                {/* Post ID Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="absolute top-4 sm:top-5 md:top-6 right-4 sm:right-5 md:right-6"
                >
                  <div className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-[#f27f0d]/20 backdrop-blur-sm border border-[#f27f0d]/50 rounded-full">
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#f27f0d] font-bold font-mono">
                      #{news.id}
                    </span>
                  </div>
                </motion.div>

                {/* Date */}
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 bg-[#f27f0d] rounded-full" />
                  <span className="text-[10px] sm:text-xs text-white/70 uppercase tracking-wider font-medium">
                    {news.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-white font-bold leading-tight mb-3 sm:mb-4 text-lg sm:text-xl md:text-2xl group-hover:text-[#f27f0d] transition-colors duration-300">
                  {news.title}
                </h3>

                {/* Read More Link */}
                <div className="flex items-center gap-1.5 sm:gap-2 text-white/60 group-hover:text-[#f27f0d] transition-colors duration-300">
                  <span className="text-xs sm:text-sm font-medium uppercase tracking-wider">
                    Read More
                  </span>
                  <motion.svg
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </motion.svg>
                </div>

                {/* Animated Bottom Line */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                  className="h-0.5 bg-gradient-to-r from-[#f27f0d] to-transparent mt-4 sm:mt-5 md:mt-6"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
