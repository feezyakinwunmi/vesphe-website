'use client';

import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { HowItWorks } from './components/sections/HowItWorks';
import { Stats } from './components/sections/Stats';
import { DiscountBanner } from './components/sections/DiscountBanner';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <DiscountBanner/>
      <Stats />
    </main>
  );
}