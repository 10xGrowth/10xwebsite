'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ecosystemPlatforms } from '@/data/ecosystemData';
import { ExternalLink, ArrowRight } from 'lucide-react';

const Ecosystem = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="ecosystem"
      ref={ref}
      className={`relative py-24 md:py-32 bg-[#F8FAFC] overflow-hidden ${inter.className}`}
    >
      <div className="absolute top-[20%] right-[-5%] w-[30rem] h-[30rem] bg-[#5FA3D0]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A4D6F] mb-6`}
          >
            The SaSarjan Ecosystem
          </h2>
          <p className="text-lg text-[#2D3748]/70 max-w-2xl mx-auto">
            SaSarjan supports multiple platforms and initiatives that encourage learning,
            collaboration, and innovation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ecosystemPlatforms.map((platform, index) => {
            const href = platform.externalLink
              ? platform.externalLink
              : `/initiatives/${platform.slug}`;
            const isExternal = !!platform.externalLink;

            return (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{ y: -6 }}
              >
                {isExternal ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:border-[#5FA3D0]/30 transition-all duration-300"
                  >
                    <CardContent platform={platform} isExternal />
                  </a>
                ) : (
                  <Link
                    href={href}
                    className="group block h-full bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:border-[#5FA3D0]/30 transition-all duration-300"
                  >
                    <CardContent platform={platform} isExternal={false} />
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
  isExternal,
}: {
  platform: (typeof ecosystemPlatforms)[number];
  isExternal: boolean;
}) {
  return (
    <>
      <div className="flex items-start justify-between mb-4">
        <span className="text-4xl">{platform.icon}</span>
        {isExternal ? (
          <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#5FA3D0] transition-colors" />
        ) : (
          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#5FA3D0] transition-colors" />
        )}
      </div>
      <h3
        className={`${playfair.className} text-xl font-bold text-[#1A4D6F] mb-1`}
      >
        {platform.name}
      </h3>
      <p className="text-sm text-[#5FA3D0] font-medium mb-3">
        {platform.tagline}
      </p>
      <p className="text-[#2D3748]/70 text-sm leading-relaxed">
        {platform.description}
      </p>
    </>
  );
}

export default Ecosystem;
