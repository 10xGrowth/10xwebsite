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
      className={`relative py-24 md:py-32 bg-[#0F172A] overflow-hidden ${inter.className}`}
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-[#5FA3D0]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight`}
          >
            What is <span className="text-[#5FA3D0]">SaSarjan</span>?
          </h2>

          <div className="space-y-6 text-[#F1F5F9]/80 text-lg leading-relaxed">
            <p>
              SaSarjan means <strong className="text-[#5FA3D0]">Co-Creation</strong>.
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
              <strong className="text-[#5FA3D0]">AI &amp; Robotics</strong> to amplify
              human potential and drive collective impact.
            </p>
          </div>
        </motion.div>

        {/* Visual — Interconnected Nodes */}
        <motion.div
          className="relative flex items-center justify-center"
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            {/* Center node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[#5FA3D0]/20 border border-[#5FA3D0]/40 flex items-center justify-center backdrop-blur-sm">
              <span className="text-[#5FA3D0] font-bold text-sm">SaSarjan</span>
            </div>

            {/* Orbiting nodes */}
            {[
              { label: 'People', top: '2%', left: '50%', color: '#7AC19E', delay: 0 },
              { label: 'Ideas', top: '25%', left: '93%', color: '#D4A373', delay: 0.4 },
              { label: 'AI & Robotics', top: '70%', left: '93%', color: '#38BDF8', delay: 0.8 },
              { label: 'Projects', top: '95%', left: '50%', color: '#5FA3D0', delay: 1.2 },
              { label: 'Resources', top: '70%', left: '7%', color: '#E879A8', delay: 1.6 },
              { label: 'Impact', top: '25%', left: '7%', color: '#A78BFA', delay: 2.0 },
            ].map((node) => (
              <motion.div
                key={node.label}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ top: node.top, left: node.left }}
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  delay: node.delay,
                  ease: 'easeInOut',
                }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm border text-xs font-semibold text-white"
                  style={{
                    backgroundColor: `${node.color}15`,
                    borderColor: `${node.color}40`,
                  }}
                >
                  {node.label}
                </div>
              </motion.div>
            ))}

            {/* Connecting lines (SVG) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 384 384"
            >
              {[
                { x: 192, y: 8 },
                { x: 357, y: 96 },
                { x: 357, y: 269 },
                { x: 192, y: 365 },
                { x: 27, y: 269 },
                { x: 27, y: 96 },
              ].map((point, i) => (
                <line
                  key={i}
                  x1="192"
                  y1="192"
                  x2={point.x}
                  y2={point.y}
                  stroke="#5FA3D0"
                  strokeOpacity="0.15"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              ))}
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatIsSaSarjan;
