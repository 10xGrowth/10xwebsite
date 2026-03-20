'use client';

import Hero from '@/components/sections/Hero';
import HowItWorks from '@/components/sections/HowItWorks';
import FeaturedCircles from '@/components/sections/FeaturedCircles';
import About from '@/components/sections/About';
import CTA from '@/components/sections/CTA';

export function LandingPage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <HowItWorks />
      <FeaturedCircles />
      <About />
      <CTA />
    </main>
  );
}
