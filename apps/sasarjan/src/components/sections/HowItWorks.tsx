'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Search, Link2, Puzzle, TrendingUp } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discover Opportunities',
    description:
      'Explore ideas, challenges, and initiatives across different domains.',
    color: '#5FA3D0',
  },
  {
    number: '02',
    icon: Link2,
    title: 'Connect with People',
    description:
      'Meet entrepreneurs, experts, volunteers, mentors, students, and organizations.',
    color: '#7AC19E',
  },
  {
    number: '03',
    icon: Puzzle,
    title: 'Co-Create Solutions',
    description:
      'Work together to design projects, programs, or ventures.',
    color: '#A78BFA',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Grow Impact',
    description:
      'Access learning, partnerships, and resources to scale meaningful initiatives.',
    color: '#D4A373',
  },
];

const HowItWorks = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="how-it-works"
      ref={ref}
      className={`relative py-24 md:py-32 bg-gradient-to-b from-[#134E4A] to-[#1A4D6F] overflow-hidden ${inter.className}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6`}
          >
            How SaSarjan Works
          </h2>
          <p className="text-lg text-[#F1F5F9]/70 max-w-2xl mx-auto">
            SaSarjan is designed to make collaboration simple and meaningful.
          </p>
        </motion.div>

        {/* Steps — Horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div className="hidden md:block absolute top-[3.5rem] left-[12%] right-[12%] h-px bg-gradient-to-r from-[#5FA3D0]/30 via-[#A78BFA]/30 to-[#D4A373]/30" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * index }}
              >
                {/* Step circle */}
                <motion.div
                  className="relative z-10 w-[4.5rem] h-[4.5rem] rounded-full mx-auto mb-6 flex items-center justify-center border-2 bg-[#0F172A]/80 backdrop-blur-sm"
                  style={{ borderColor: `${step.color}60` }}
                  whileHover={{ scale: 1.1 }}
                >
                  <step.icon
                    className="w-6 h-6"
                    style={{ color: step.color }}
                  />
                </motion.div>

                <span
                  className="text-xs font-bold tracking-widest uppercase mb-2 block"
                  style={{ color: step.color }}
                >
                  Step {step.number}
                </span>

                <h3
                  className={`${playfair.className} text-lg font-bold text-white mb-3`}
                >
                  {step.title}
                </h3>

                <p className="text-[#F1F5F9]/60 text-sm leading-relaxed max-w-[14rem] mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
