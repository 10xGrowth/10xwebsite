'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowRight } from 'lucide-react';

const showcases = [
  {
    title: 'Accident Free Auroville',
    description:
      'A community-driven initiative making Auroville roads safer through practical solutions, awareness, and collaborative action.',
    href: '/initiatives/accident-free-auroville',
    tag: 'Community Safety',
    color: '#7AC19E',
  },
  {
    title: 'The Collective Path of Humanity',
    description:
      'A book exploring how collective intelligence and co-creation can address complex global challenges and shape a resilient future.',
    href: '/initiatives/collective-path-of-humanity',
    tag: 'Knowledge Sharing',
    color: '#5FA3D0',
  },
  {
    title: 'Child Friendly Village',
    description:
      'A co-created commitment to nurture every child — from infancy through adolescence — across health, education, safety, and opportunity.',
    href: '/initiatives/child-friendly-village',
    tag: 'Child Well-being',
    color: '#E8783A',
  },
];

const examples = [
  'Youth skill development initiatives',
  'Community improvement projects',
  'Innovation collaborations',
  'Knowledge sharing circles',
  'Social entrepreneurship programs',
];

const CoCreationInAction = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="co-creation"
      ref={ref}
      className={`relative py-32 md:py-48 bg-[#0F0A2A] overflow-hidden ${inter.className}`}
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-[#00D4AA]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2
            className={`${playfair.className} text-4xl md:text-5xl font-bold text-[#F5F0FF] mb-8 tracking-tight`}
          >
            Co-Creation in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4AA] to-[#2DDAB4]">Action</span>
          </h2>
          <p className="text-xl text-[#B8B0D8] max-w-3xl mx-auto leading-relaxed font-medium">
            Across diverse communities, SaSarjan initiatives bring people together to solve meaningful challenges through shared purpose.
          </p>
        </motion.div>

        {/* Featured initiative cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {showcases.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Link
                href={item.href}
                className="relative block h-full bg-[#1A1040]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 hover:border-white/10 transition-all duration-500 shadow-2xl overflow-hidden"
              >
                {/* Visual accent top edge */}
                <div 
                  className="absolute top-0 left-10 right-10 h-1 rounded-b-full opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ backgroundColor: item.color }}
                />

                <span
                  className="inline-block px-4 py-1.5 text-xs font-bold rounded-full mb-8 tracking-widest uppercase"
                  style={{
                    color: item.color,
                    backgroundColor: `${item.color}15`,
                    border: `1px solid ${item.color}25`,
                  }}
                >
                  {item.tag}
                </span>

                <h3
                  className={`${playfair.className} text-2xl font-bold text-[#F5F0FF] mb-5 tracking-tight group-hover:text-white transition-colors`}
                >
                  {item.title}
                </h3>

                <p className="text-[#B8B0D8] leading-loose mb-10 text-lg group-hover:text-[#F5F0FF]/90 transition-colors">
                  {item.description}
                </p>

                <div className="flex items-center text-[#B8B0D8] group-hover:text-white group-hover:gap-3 transition-all font-bold">
                  <span className="text-sm uppercase tracking-widest">Learn more</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" style={{ color: item.color }} />
                </div>
                
                {/* Subtle card internal glow */}
                <div 
                  className="absolute bottom-[-20%] right-[-10%] w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"
                  style={{ backgroundColor: item.color }}
                />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Growing Initiatives Cloud */}
        <motion.div
          className="relative bg-[#1A1040]/30 backdrop-blur-md border border-white/5 rounded-[3rem] p-12 md:p-16 overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00D4AA]/30 to-transparent" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="max-w-xs">
              <p className="text-sm font-bold text-[#00D4AA] uppercase tracking-[0.2em] mb-4">
                Growing Initiatives
              </p>
              <h4 className={`${playfair.className} text-3xl font-bold text-[#F5F0FF] leading-tight`}>
                And many more in the making...
              </h4>
            </div>
            
            <div className="flex flex-wrap gap-4 max-w-2xl">
              {examples.map((example) => (
                <span
                  key={example}
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-base text-[#B8B0D8] hover:bg-white/10 hover:text-white hover:border-[#00D4AA]/30 transition-all duration-300 cursor-default"
                >
                  {example}
                </span>
              ))}
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 flex items-center gap-4 text-[#B8B0D8]/60 text-sm">
            <div className="w-2 h-2 rounded-full bg-[#00D4AA] animate-pulse" />
            <span className="italic">Every collaboration creates a ripple effect of shared purpose.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoCreationInAction;
