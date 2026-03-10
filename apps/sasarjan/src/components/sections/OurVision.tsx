'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Heart, Users, Leaf } from 'lucide-react';

const pillars = [
  {
    icon: Heart,
    title: 'Personal Wellbeing',
    description: 'Empowering individuals to grow, learn, and thrive.',
    color: '#E879A8',
  },
  {
    icon: Users,
    title: 'Community Wellbeing',
    description: 'Building stronger, more connected communities together.',
    color: '#5FA3D0',
  },
  {
    icon: Leaf,
    title: 'Planetary Wellbeing',
    description: 'Restoring harmony between humanity and nature.',
    color: '#7AC19E',
  },
];

const OurVision = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="vision"
      ref={ref}
      className={`relative py-24 md:py-32 bg-gradient-to-b from-[#0F172A] to-[#134E4A] overflow-hidden ${inter.className}`}
    >
      <div className="absolute top-0 right-[10%] w-[30rem] h-[30rem] bg-[#7AC19E]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8`}
          >
            Our Vision
          </h2>

          <p
            className={`${playfair.className} text-xl md:text-2xl text-[#F1F5F9]/80 italic leading-relaxed max-w-3xl mx-auto mb-6`}
          >
            A world where collaborative efforts lead to personal, community, and planetary
            wellbeing.
          </p>
          <p className="text-lg text-[#5FA3D0] max-w-2xl mx-auto mb-16">
            Through co-creation, we transform challenges into opportunities for collective
            prosperity.
          </p>
        </motion.div>

        {/* Three Pillars — Glassmorphism Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              whileHover={{ y: -4 }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 mx-auto transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${pillar.color}20` }}
              >
                <pillar.icon
                  className="w-7 h-7"
                  style={{ color: pillar.color }}
                />
              </div>
              <h3
                className={`${playfair.className} text-xl font-bold text-white mb-3`}
              >
                {pillar.title}
              </h3>
              <p className="text-[#F1F5F9]/60 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurVision;
