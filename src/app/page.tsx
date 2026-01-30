'use client';

import FuturisticHero from '@/components/FuturisticHero';
import LatestNews from '@/components/LatestNews';
import RelatedProjects from '@/components/RelatedProjects';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <FuturisticHero />
      <LatestNews />
      <RelatedProjects />
      <Footer />
    </main>
  );
}
