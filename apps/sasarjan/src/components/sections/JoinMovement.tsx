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
      className={`relative py-32 md:py-48 bg-[#0F0A2A] overflow-hidden ${inter.className}`}
    >
      {/* Massive Glow Orbs for Atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-[#FF6B6B]/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-[#00D4AA]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          className="relative bg-[#1A1040]/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] p-12 md:p-20 shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Subtle background pattern/overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B6B]/5 via-transparent to-[#00D4AA]/5 pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2
              className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F0FF] mb-10 tracking-tight leading-tight`}
            >
              Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B6B] to-[#E8507A]">Movement</span>
            </h2>

            <p className="text-xl md:text-2xl text-[#B8B0D8] leading-relaxed max-w-3xl mx-auto mb-6 font-medium">
              SaSarjan welcomes anyone who wishes to learn, contribute, and collaborate toward a flourishing future.
            </p>
            <p className="text-lg text-[#B8B0D8]/70 leading-relaxed max-w-2xl mx-auto mb-12">
              Whether you want to start a project, support an initiative, or simply explore
              new possibilities, you are a vital part of this ecosystem.
            </p>

            <motion.p
              className={`${playfair.className} text-2xl md:text-3xl italic text-[#00D4AA] mb-16 max-w-2xl mx-auto leading-relaxed`}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              "Together, we can create a future where prosperity is shared, sustainable, and
              meaningful."
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Link href="/contact" className="w-full sm:w-auto">
                <button className="w-full px-12 py-5 bg-gradient-to-r from-[#FF6B6B] to-[#E8507A] text-white rounded-2xl font-bold text-xl shadow-xl shadow-[#FF6B6B]/20 hover:shadow-[#FF6B6B]/40 hover:-translate-y-1 transition-all duration-300">
                  Join SaSarjan
                </button>
              </Link>
              <Link href="/how-it-works" className="w-full sm:w-auto">
                <button className="w-full px-12 py-5 border-2 border-[#00D4AA] text-[#00D4AA] font-bold text-xl rounded-2xl hover:bg-[#00D4AA] hover:text-[#0F0A2A] transition-all duration-300">
                  Learn How It Works
                </button>
              </Link>
            </motion.div>
          </motion.div>
          
          {/* Animated corner light */}
          <motion.div 
            className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-[#FF6B6B]/20 to-transparent blur-3xl pointer-events-none"
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default JoinMovement;
