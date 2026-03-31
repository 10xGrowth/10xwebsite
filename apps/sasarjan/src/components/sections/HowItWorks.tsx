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
    color: '#FF6B6B',
  },
  {
    number: '02',
    icon: Link2,
    title: 'Connect with People',
    description:
      'Meet entrepreneurs, experts, volunteers, mentors, students, and organizations.',
    color: '#00D4AA',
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
    color: '#FFB347',
  },
];

const HowItWorks = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="how-it-works"
      ref={ref}
      className={`relative py-32 md:py-48 bg-[#0F0A2A] overflow-hidden ${inter.className}`}
    >
      {/* Background glow elements */}
      <div className="absolute top-1/2 left-0 w-[40rem] h-[40rem] bg-[#00D4AA]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/2 right-0 w-[40rem] h-[40rem] bg-[#FF6B6B]/5 rounded-full blur-[140px] pointer-events-none" />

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
            How SaSarjan Works
          </h2>
          <p className="text-xl text-[#B8B0D8] max-w-2xl mx-auto font-medium">
            Our ecosystem follows a fluid, collaborative process designed to turn collective energy into tangible impact.
          </p>
        </motion.div>

        {/* Steps — Horizontal timeline */}
        <div className="relative mt-20">
          {/* Connecting line — desktop with flowing effect */}
          <div className="hidden md:block absolute top-[4rem] left-[10%] right-[10%] h-[2px] bg-white/10 overflow-hidden">
            <motion.div 
              className="w-full h-full bg-gradient-to-r from-[#FF6B6B] via-[#00D4AA] to-[#FFB347]"
              initial={{ x: '-100%' }}
              animate={isInView ? { x: '100%' } : {}}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative flex flex-col items-center text-center group"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 * index }}
              >
                {/* Step Circle with Glow */}
                <div className="relative mb-10">
                  <motion.div
                    className="relative z-10 w-32 h-32 rounded-full flex items-center justify-center p-1"
                    style={{ 
                      background: `linear-gradient(135deg, ${step.color}40, transparent)`,
                      border: `2px solid ${step.color}60`
                    }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <div className="w-full h-full rounded-full bg-[#1A1040] flex items-center justify-center shadow-2xl">
                      <step.icon
                        className="w-12 h-12"
                        style={{ color: step.color }}
                      />
                    </div>
                  </motion.div>
                  
                  {/* Glowing step number */}
                  <div 
                    className="absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg text-white shadow-lg"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.number}
                  </div>
                  
                  {/* Outer Pulsing Glow */}
                  <div 
                    className={`absolute inset-0 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                    style={{ backgroundColor: step.color }}
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + 0.2 * index }}
                >
                  <h3
                    className={`${playfair.className} text-2xl font-bold text-[#F5F0FF] mb-5 tracking-tight`}
                  >
                    {step.title}
                  </h3>

                  <p className="text-[#B8B0D8] text-lg leading-relaxed font-medium">
                    {step.description}
                  </p>
                </motion.div>

                {/* Mobile connecting line icon */}
                <div className="md:hidden mt-8 text-white/20">
                  <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent mx-auto" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
