'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ecosystemPlatforms } from '@/data/ecosystemData';
import { ExternalLink, ArrowRight } from 'lucide-react';

const platformBranding: Record<string, { color: string; gradient: string }> = {
  talentexcel: { color: '#00D4AA', gradient: 'from-[#00D4AA]/10 to-transparent' },
  sevapremi: { color: '#FF6B6B', gradient: 'from-[#FF6B6B]/10 to-transparent' },
  '10xgrowth': { color: '#A78BFA', gradient: 'from-[#A78BFA]/10 to-transparent' },
  nanhasitara: { color: '#FFB347', gradient: 'from-[#FFB347]/10 to-transparent' },
  happy247: { color: '#E879A8', gradient: 'from-[#E879A8]/10 to-transparent' },
};

const Ecosystem = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="ecosystem"
      ref={ref}
      className={`relative py-32 md:py-48 bg-[#0F0A2A] overflow-hidden ${inter.className}`}
    >
      <div className="absolute top-[20%] right-[-5%] w-[40rem] h-[40rem] bg-[#00D4AA]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F0FF] mb-8 tracking-tight`}
          >
            The SaSarjan Ecosystem
          </h2>
          <p className="text-xl text-[#B8B0D8] max-w-3xl mx-auto font-medium leading-relaxed">
            A growing network of platforms and initiatives designed to unlock potential across all domains of life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {ecosystemPlatforms.map((platform, index) => {
            const branding = platformBranding[platform.id] || { color: '#5FA3D0', gradient: 'from-[#5FA3D0]/10 to-transparent' };
            const href = platform.externalLink
              ? platform.externalLink
              : `/initiatives/${platform.slug}`;
            const isExternal = !!platform.externalLink;

            return (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                {isExternal ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block h-full bg-[#1A1040]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${branding.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    <CardContent platform={platform} branding={branding} isExternal />
                  </a>
                ) : (
                  <Link
                    href={href}
                    className="group relative block h-full bg-[#1A1040]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${branding.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    <CardContent platform={platform} branding={branding} isExternal={false} />
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

function CardContent({
  platform,
  branding,
  isExternal,
}: {
  platform: (typeof ecosystemPlatforms)[number];
  branding: { color: string; gradient: string };
  isExternal: boolean;
}) {
  return (
    <div className="relative z-10">
      <div className="flex items-start justify-between mb-8">
        <div 
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-5xl shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
          style={{ 
            background: `linear-gradient(135deg, ${branding.color}30, ${branding.color}10)`,
            border: `1px solid ${branding.color}40`
          }}
        >
          {platform.icon}
        </div>
        {isExternal ? (
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
            <ExternalLink className="w-5 h-5 text-[#B8B0D8] group-hover:text-white" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors">
            <ArrowRight className="w-5 h-5 text-[#B8B0D8] group-hover:text-white" />
          </div>
        )}
      </div>
      
      <h3
        className={`${playfair.className} text-2xl font-bold text-[#F5F0FF] mb-2 tracking-tight group-hover:text-white`}
      >
        {platform.name}
      </h3>
      <p 
        className="text-lg font-bold mb-4 tracking-wide"
        style={{ color: branding.color }}
      >
        {platform.tagline}
      </p>
      <p className="text-[#B8B0D8] leading-relaxed text-lg font-medium group-hover:text-[#F5F0FF]/90">
        {platform.description}
      </p>
    </div>
  );
}

export default Ecosystem;
