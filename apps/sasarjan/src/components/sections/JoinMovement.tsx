'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const JoinMovement = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="join-movement"
      ref={ref}
      className={`relative py-24 md:py-32 bg-gradient-to-b from-white to-[#FFFBEB] overflow-hidden ${inter.className}`}
    >
      {/* Glow orbs */}
      <div className="absolute top-[30%] left-[10%] w-[25rem] h-[25rem] bg-[#D4A373]/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[15%] w-[20rem] h-[20rem] bg-[#5FA3D0]/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A4D6F] mb-8`}
          >
            Join the Movement
          </h2>

          <p className="text-lg md:text-xl text-[#2D3748]/80 leading-relaxed max-w-2xl mx-auto mb-4">
            SaSarjan welcomes anyone who wishes to learn, contribute, and collaborate.
          </p>
          <p className="text-lg text-[#2D3748]/70 leading-relaxed max-w-2xl mx-auto mb-10">
            Whether you want to start a project, support an initiative, or simply explore
            new possibilities, you are welcome in this ecosystem.
          </p>

          <motion.p
            className={`${playfair.className} text-xl md:text-2xl italic text-[#1A4D6F]/80 mb-12 max-w-xl mx-auto`}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Together, we can create a future where prosperity is shared, sustainable, and
            meaningful.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-5 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="/contact">
              <button className="px-10 py-4 bg-[#1A4D6F] text-white rounded-full font-semibold text-lg shadow-lg shadow-[#1A4D6F]/20 hover:shadow-[#1A4D6F]/40 hover:bg-[#153e5a] hover:-translate-y-1 transition-all duration-300">
                Join SaSarjan
              </button>
            </Link>
            <Link href="/how-it-works">
              <button className="px-10 py-4 border-2 border-[#1A4D6F] text-[#1A4D6F] font-bold text-lg rounded-full hover:bg-[#1A4D6F] hover:text-white transition-all duration-300">
                Learn How It Works
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default JoinMovement;
