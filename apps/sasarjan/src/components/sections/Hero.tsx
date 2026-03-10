'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className={`relative w-full h-screen overflow-hidden ${inter.className}`}>
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/hero-bg.png"
        className="absolute inset-0 w-full h-full object-cover z-0"
        aria-hidden="true"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-tr from-[#113046]/70 via-white/10 to-[#5FA3D0]/20 pointer-events-none" />

      {/* Animated Glow Orbs */}
      <div className="absolute top-[20%] right-[-5%] w-[30rem] h-[30rem] bg-pink-500/15 rounded-full blur-[120px] pointer-events-none animate-[slow-glow_18s_ease-in-out_infinite]" />
      <div className="absolute top-[-10%] left-[-5%] w-[40rem] h-[40rem] bg-[#5FA3D0]/10 rounded-full blur-[120px] pointer-events-none animate-[slow-glow_20s_ease-in-out_infinite]" />
      <div className="absolute bottom-[5%] right-[0%] w-[35rem] h-[35rem] bg-[#D4A373]/10 rounded-full blur-[100px] pointer-events-none animate-[slow-glow_15s_ease-in-out_infinite]" />
      <div className="absolute bottom-[-10%] left-[10%] w-[30rem] h-[30rem] bg-[#7AC19E]/10 rounded-full blur-[100px] pointer-events-none animate-[slow-glow_25s_ease-in-out_infinite]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1
            className={`${playfair.className} text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 tracking-tight text-white drop-shadow-lg`}
          >
            Co-Creating a Future of
            <br />
            <span className="text-[#5FA3D0]">Collective Prosperity</span>
          </h1>
        </motion.div>

        <motion.p
          className="max-w-2xl text-lg md:text-xl text-white/90 font-normal mb-10 leading-relaxed drop-shadow-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          SaSarjan brings together entrepreneurs, students, professionals, volunteers,
          organizations, and institutions to co-create solutions that strengthen human
          potential, organizations, communities, and our planet.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-5 items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <Link href="/contact">
            <button className="px-8 py-4 bg-[#1A4D6F] text-white rounded-full font-semibold text-lg shadow-lg shadow-[#1A4D6F]/30 hover:shadow-[#1A4D6F]/50 hover:bg-[#153e5a] hover:-translate-y-1 transition-all duration-300">
              Join the Ecosystem
            </button>
          </Link>
          <Link href="/#ecosystem">
            <button className="px-8 py-4 border-2 border-white/40 text-white font-bold text-lg rounded-full bg-white/5 backdrop-blur-sm hover:bg-white/15 transition-all duration-300 shadow-md hover:shadow-lg">
              Explore Projects
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
};

export default Hero;
