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
    color: '#FF6B6B',
    gradient: 'from-[#FF6B6B] to-[#E8507A]',
  },
  {
    icon: Users,
    title: 'Community Wellbeing',
    description: 'Building stronger, more connected communities together.',
    color: '#00D4AA',
    gradient: 'from-[#00D4AA] to-[#2DDAB4]',
  },
  {
    icon: Leaf,
    title: 'Planetary Wellbeing',
    description: 'Restoring harmony between humanity and nature.',
    color: '#2DDAB4',
    gradient: 'from-[#2DDAB4] to-[#134E4A]',
  },
];

const OurVision = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="vision"
      ref={ref}
      className={`relative py-32 md:py-48 bg-gradient-to-br from-[#0F0A2A] via-[#0F0A2A] to-[#00D4AA]/20 overflow-hidden ${inter.className}`}
    >
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-[#FF6B6B]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-10%] w-[50rem] h-[50rem] bg-[#00D4AA]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F0FF] mb-10 tracking-tight`}
          >
            Our Vision
          </h2>

          <p
            className={`${playfair.className} text-xl md:text-2xl text-[#B8B0D8] italic leading-relaxed max-w-4xl mx-auto mb-8`}
          >
            "A world where collaborative efforts lead to personal, community, and planetary
            wellbeing."
          </p>
          <p className="text-xl text-[#00D4AA] font-semibold max-w-3xl mx-auto mb-20 tracking-wide">
            Through co-creation, we transform challenges into opportunities for collective
            prosperity.
          </p>
        </motion.div>

        {/* Three Pillars — Enhanced Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              className="relative group p-[1px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + index * 0.15 }}
              whileHover={{ y: -12 }}
            >
              {/* Gradient Border */}
              <div className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Card Body */}
              <div className="relative bg-[#1A1040]/90 backdrop-blur-xl rounded-[23px] p-10 h-full flex flex-col items-center">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 shadow-lg"
                  style={{ 
                    background: `linear-gradient(135deg, ${pillar.color}30, ${pillar.color}10)`,
                    border: `1px solid ${pillar.color}40`
                  }}
                >
                  <pillar.icon
                    className="w-10 h-10"
                    style={{ color: pillar.color }}
                  />
                </div>
                <h3
                  className={`${playfair.className} text-2xl font-bold text-[#F5F0FF] mb-5 tracking-tight`}
                >
                  {pillar.title}
                </h3>
                <p className="text-[#B8B0D8] leading-loose text-lg font-medium">
                  {pillar.description}
                </p>
                
                {/* Subtle bottom accent glow */}
                <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r ${pillar.gradient} blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurVision;
