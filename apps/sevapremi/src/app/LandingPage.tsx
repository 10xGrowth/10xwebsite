'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@platform/auth';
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
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) router.replace('/dashboard');
  }, [user, loading, router]);
  return (
    <main className="min-h-screen bg-seva-cream">
      {/* 1. Hero — logo-centric, scope badges, emotional headline */}
      <Hero />
      {/* 2. Featured active circles + cloneable templates (2nd fold) */}
      <FeaturedCircles />
      {/* 3. Why join — 3 benefit cards */}
      <WhyJoin />
      {/* 4. Emotional hook — why India needs this */}
      <BrandStory />
      {/* 5. The four pillars — Problems, Solutions, Circles, Changemakers */}
      <Ecosystem />
      {/* 6. Deep dive into the Circle concept — anatomy, features, mock example */}
      <WhatIsCircle />
      {/* 7. The journey — 6 steps from seeing a problem to celebrating impact */}
      <HowItWorks />
      {/* 8. Changemakers — the four roles: Organizer, Volunteer, Donor, NGO */}
      <ForWho />
      {/* 9. Six cause categories with examples */}
      <About />
      {/* 10. Community voices — social proof */}
      <Testimonials />
      {/* 11. Final CTA — "Become a SevaPremi" */}
      <CTA />
    </main>
  );
}
