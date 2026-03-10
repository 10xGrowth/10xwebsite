'use client';

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustedBySection } from "@/components/sections/TrustedBySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { motion } from "framer-motion";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "10xGrowth",
  url: "https://10xgrowth.com",
  logo: "https://10xgrowth.com/favicon.png",
  description:
    "B2B Growth & Innovation Consulting — 50+ domain experts helping ambitious businesses scale with strategy, innovation, and execution.",
  contactPoint: { "@type": "ContactPoint", email: "hello@10xgrowth.com" },
  sameAs: ["https://www.linkedin.com/company/10xgrowth"],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden selection:bg-[hsl(var(--green-growth))/20]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* Floating Background Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0], rotate: [0, 360], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-[hsl(var(--blue-tech))/5] rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 100, 0], rotate: [360, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] bg-[hsl(var(--green-growth))/5] rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -100, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[10%] left-[20%] w-[45%] h-[45%] bg-[hsl(var(--orange-action))/5] rounded-full blur-[120px]"
        />
      </div>

      <Navigation />
      <HeroSection />
      <TrustedBySection />
      <ServicesSection />
      <ProcessSection />
      <WhyUsSection />
      <TeamSection />
      <ContactSection />
      <Footer />

      {/* Bottom spacer for footer */}
      <div className="h-32" />
    </div>
  );
}
