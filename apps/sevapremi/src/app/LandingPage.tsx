'use client';

import Hero from '@/components/sections/Hero';
import WhyJoin from '@/components/sections/WhyJoin';
import BrandStory from '@/components/sections/BrandStory';
import Ecosystem from '@/components/sections/Ecosystem';
import WhatIsCircle from '@/components/sections/WhatIsCircle';
import HowItWorks from '@/components/sections/HowItWorks';
import ForWho from '@/components/sections/ForWho';
import About from '@/components/sections/About';
import FeaturedCircles from '@/components/sections/FeaturedCircles';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';

export function LandingPage() {
  return (
    <main className="min-h-screen bg-seva-cream">
      {/* 1. Brand intro — SevaPremi name, meaning, four pillars teaser */}
      <Hero />
      {/* 2. Why join — 3 benefit cards */}
      <WhyJoin />
      {/* 3. Emotional hook — why India needs this */}
      <BrandStory />
      {/* 3. The four pillars — Problems, Solutions, Circles, Changemakers */}
      <Ecosystem />
      {/* 4. Deep dive into the Circle concept — anatomy, features, mock example */}
      <WhatIsCircle />
      {/* 5. The journey — 6 steps from seeing a problem to celebrating impact */}
      <HowItWorks />
      {/* 6. Changemakers — the four roles: Organizer, Volunteer, Donor, NGO */}
      <ForWho />
      {/* 7. Six cause categories with examples */}
      <About />
      {/* 8. Live circles from database */}
      <FeaturedCircles />
      {/* 9. Community voices — social proof */}
      <Testimonials />
      {/* 10. Final CTA — "Become a SevaPremi" */}
      <CTA />
    </main>
  );
}
