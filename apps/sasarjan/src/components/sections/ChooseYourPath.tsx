'use client';

import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { playfair, inter } from '@/data/fonts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import {
  Rocket,
  GraduationCap,
  Briefcase,
  HeartHandshake,
  Building,
  BadgeDollarSign,
} from 'lucide-react';

const paths = [
  {
    icon: Rocket,
    title: 'Entrepreneurs',
    description:
      'Launch ideas, find collaborators, and build impactful ventures.',
    color: '#FF6B6B',
  },
  {
    icon: GraduationCap,
    title: 'Students & Youth',
    description:
      'Learn real-world skills, participate in projects, and discover your potential.',
    color: '#00D4AA',
  },
  {
    icon: Briefcase,
    title: 'Professionals & Experts',
    description:
      'Share knowledge, mentor others, and collaborate on meaningful initiatives.',
    color: '#A78BFA',
  },
  {
    icon: HeartHandshake,
    title: 'Volunteers',
    description:
      'Contribute your time and skills to projects that improve communities.',
    color: '#FFB347',
  },
  {
    icon: Building,
    title: 'Organizations',
    description:
      'Partner with innovators and communities to address important challenges.',
    color: '#38BDF8',
  },
  {
    icon: BadgeDollarSign,
    title: 'Investors & Donors',
    description:
      'Support initiatives that create lasting social and economic value.',
    color: '#E879A8',
  },
];

const PathCard = ({ path, index, isInView }: { path: typeof paths[0]; index: number; isInView: boolean }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      className="min-w-[300px] md:min-w-0 group relative bg-[#1A1040]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 transition-all duration-500 cursor-pointer shadow-2xl overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 * index }}
      onMouseMove={onMouseMove}
      whileHover={{ y: -10, scale: 1.02 }}
    >
      {/* Background Spotlight */}
      <motion.div
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              ${path.color}15,
              transparent 80%
            )
          `,
        }}
      />

      {/* Border Beam Animation */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className={`absolute inset-0 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700`}>
          <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
               style={{
                 background: `conic-gradient(from 0deg, transparent, ${path.color}40, transparent 20%)`
               }}
          />
        </div>
      </div>

      <div className="relative z-10">
        {/* Icon Container */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg overflow-hidden relative"
          style={{ 
            background: `linear-gradient(135deg, ${path.color}25, ${path.color}05)`,
            border: `1px solid ${path.color}30`
          }}
        >
          <path.icon
            className="w-10 h-10 relative z-10"
            style={{ color: path.color }}
          />
          {/* Internal icon glow */}
          <div className={`absolute inset-0 blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} style={{ backgroundColor: path.color }} />
        </div>

        <h3
          className={`${playfair.className} text-2xl font-bold text-[#F5F0FF] mb-5 tracking-tight group-hover:text-white transition-colors`}
        >
          {path.title}
        </h3>

        <p className="text-[#B8B0D8] leading-relaxed text-lg font-medium group-hover:text-[#F5F0FF] transition-colors">
          {path.description}
        </p>

        {/* Diagonal Shimmer/Sheen */}
        <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-25 group-hover:left-[200%] transition-all duration-1000 ease-in-out pointer-events-none" />
      </div>
      
      {/* Subtle bottom border accent */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ 
          background: `linear-gradient(90deg, transparent, ${path.color}, transparent)`
        }}
      />
    </motion.div>
  );
};

const ChooseYourPath = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section
      id="choose-your-path"
      ref={ref}
      className={`relative py-32 md:py-48 bg-[#0F0A2A] overflow-hidden ${inter.className}`}
    >
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-0 w-[50rem] h-[50rem] bg-[#FF6B6B]/5 rounded-full blur-[160px] pointer-events-none opacity-50" />
      <div className="absolute bottom-0 right-0 w-[50rem] h-[50rem] bg-[#00D4AA]/5 rounded-full blur-[160px] pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2
            className={`${playfair.className} text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F0FF] mb-8 tracking-tight`}
          >
            Choose Your Path
          </h2>
          <p className="text-xl text-[#B8B0D8] max-w-2xl mx-auto font-medium">
            Join the ecosystem in a way that aligns with your purpose and potential.
          </p>
        </motion.div>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-x-auto md:overflow-visible pb-12 md:pb-0 scroll-smooth no-scrollbar px-1 md:px-0">
          {paths.map((path, index) => (
            <PathCard key={path.title} path={path} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default ChooseYourPath;
