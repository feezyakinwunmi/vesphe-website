'use client';

import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { HealthGuidance } from './components/sections/HealthGuidance';
import { Goals } from './components/sections/Goals';
import { Recommendations } from './components/sections/Recommendations';
import { WhyVesphe } from './components/sections/WhyVesphe';
import { HowItWorks } from './components/sections/HowItWorks';
import { Stats } from './components/sections/Stats';
import { DiscountBanner } from './components/sections/DiscountBanner';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Header />
       <Hero />

      <HealthGuidance />

      <Features />

      <HowItWorks />

      <Goals />

      <Recommendations />

      <WhyVesphe />
      <DiscountBanner/>
      
    </main>
  );
}