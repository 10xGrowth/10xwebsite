'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const WhatIsSaSarjan = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="what-is-sasarjan"
      ref={ref}
      className={`relative py-32 md:py-48 bg-[#0F0A2A] overflow-hidden ${inter.className}`}
    >
      {/* Background glow - Energetic pulse */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-[#FF6B6B]/5 rounded-full blur-[180px] pointer-events-none animate-pulse" />
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-[#00D4AA]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F0FF] mb-10 leading-tight tracking-tight`}
          >
            What is <span className="text-[#FF6B6B]">SaSarjan</span>?
          </h2>

          <div className="space-y-8 text-[#B8B0D8] text-lg md:text-xl leading-relaxed font-medium">
            <p>
              SaSarjan means <strong className="text-[#FF6B6B] font-bold">Co-Creation</strong>.
            </p>
            <p>
              It is a collaborative ecosystem where people from diverse backgrounds come
              together to design solutions, launch initiatives, and accelerate meaningful
              change.
            </p>
            <p>
              We believe that the complex challenges of our time can only be addressed when
              many minds and many hearts work together.
            </p>
            <p>
              SaSarjan enables this collaboration by connecting people, ideas, projects,
              resources, and emerging technologies like{' '}
              <strong className="text-[#00D4AA] font-bold">AI &amp; Robotics</strong> to amplify
              human potential and drive collective impact.
            </p>
          </div>
        </motion.div>

        {/* Visual — Modern Nexus Core */}
        <motion.div
          className="relative flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="relative w-full max-w-[280px] md:max-w-[360px] aspect-square mx-auto flex items-center justify-center">

            {/* Spinning decorative rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-[#FF6B6B]/20"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[15%] rounded-full border border-[#00D4AA]/20"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[30%] rounded-full border border-dashed border-[#FFB347]/20"
            />

            {/* Glowing Center Core */}
            <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-[#FF6B6B] to-[#E8507A] flex items-center justify-center z-20 shadow-[0_0_40px_rgba(255,107,107,0.5)] border border-white/20">
              {/* Pulse effect */}
              <div className="absolute inset-0 rounded-full animate-ping bg-[#FF6B6B] opacity-20" />
              <span className={`text-[#0F0A2A] font-extrabold text-base md:text-xl tracking-tighter ${playfair.className}`}>SaSarjan</span>
            </div>

            {/* Orbiting Glass Pills */}
            {[
              { label: 'People', color: '#FF6B6B', angle: 0 },
              { label: 'Ideas', color: '#FFB347', angle: 60 },
              { label: 'AI & Robotics', color: '#00D4AA', angle: 120 },
              { label: 'Projects', color: '#38BDF8', angle: 180 },
              { label: 'Resources', color: '#A78BFA', angle: 240 },
              { label: 'Impact', color: '#E879A8', angle: 300 },
            ].map((node, i) => (
              <div
                key={node.label}
                className="absolute inset-0 pointer-events-none"
                style={{ transform: `rotate(${node.angle}deg)` }}
              >
                {/* Connecting Beam */}
                <motion.div
                  className="absolute left-1/2 top-[30px] md:top-[35px] w-[1px] md:w-[2px] origin-top"
                  style={{
                    height: 'calc(50% - 70px)', // dynamically avoids center core
                    backgroundImage: `linear-gradient(to bottom, ${node.color}80, transparent)`
                  }}
                  initial={{ scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                />

                {/* Node Pill */}
                <motion.div
                  className="absolute top-0 left-1/2 pointer-events-auto origin-center mt-[-2px]"
                  style={{ x: "-50%", y: "-50%", rotate: -node.angle }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 300 }}
                >
                  <div className="relative px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-[#1A1040]/80 backdrop-blur-md border border-white/10 flex items-center gap-2 md:gap-3 transition-all hover:border-white/30 hover:bg-white/5 shadow-xl group cursor-default">
                    <span
                      className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full shadow-[0_0_8px_currentColor] group-hover:animate-pulse"
                      style={{ backgroundColor: node.color, color: node.color }}
                    />
                    <span className="text-[#F5F0FF] text-[11px] md:text-sm font-semibold tracking-wide whitespace-nowrap leading-none">
                      {node.label}
                    </span>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatIsSaSarjan;
